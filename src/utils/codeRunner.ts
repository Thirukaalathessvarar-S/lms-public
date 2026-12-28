import initSqlJs from 'sql.js'
import sqlWasmUrl from 'sql.js/dist/sql-wasm-browser.wasm?url'
import type {PyodideAPI} from 'pyodide'
import type {CodeTestCase , TestResult , SqlCell , DatasetTable} from '../interfaces/types.ts'

// the student's code runs in this browser , the api only gets which tests passed (his rule : free , no code server)

const RUN_LIMIT_MS = 5000;

let pyodide: PyodideAPI | null = null;

// the same comparison for every language : line ends and spaces at the end of a line do not count
export function sameOutput(output:string , expected:string){
    const clean = (text:string)=>text.replaceAll('\r\n' , '\n').split('\n').map((line)=>line.trimEnd()).join('\n').trim();
    return clean(output)===clean(expected);
}

// javascript runs in a worker , so a loop that never ends is stopped after 5 seconds
function runJavaScript(code:string , input:string){
    const workerCode = `self.onmessage = (event) => {
        const lines = [];
        const print = (...parts) => lines.push(parts.map((part) => typeof part === 'string' ? part : JSON.stringify(part)).join(' '));
        try {
            new Function('input', 'console', event.data.code)(event.data.input, { log: print, error: print, info: print });
            self.postMessage({ output: lines.join('\\n'), error: '' });
        }
        catch (err) {
            self.postMessage({ output: lines.join('\\n'), error: String(err) });
        }
    }`;
    const workerUrl = URL.createObjectURL(new Blob([workerCode] , {type:'text/javascript'}));
    const worker = new Worker(workerUrl);
    return new Promise<{output:string; error:string}>((resolve)=>{
        const timer = setTimeout(()=>{
            worker.terminate();
            resolve({output:'' , error:'stopped after 5 seconds'});
        } , RUN_LIMIT_MS);
        worker.onmessage = (event)=>{
            clearTimeout(timer);
            worker.terminate();
            URL.revokeObjectURL(workerUrl);
            resolve(event.data);
        };
        worker.postMessage({code , input});
    });
}

// pyodide is about 10 MB , so it loads once , the first time python runs
async function runPython(code:string , input:string){
    if(!pyodide){
        const {loadPyodide} = await import('pyodide');
        pyodide = await loadPyodide({indexURL:'/pyodide/'});
    }
    pyodide.globals.set('student_code' , code);
    pyodide.globals.set('student_input' , input);
    try{
        const output = await pyodide.runPythonAsync(`
import sys, io
sys.stdin = io.StringIO(student_input)
buffer = io.StringIO()
sys.stdout = buffer
try:
    exec(student_code, {'__name__': '__main__'})
finally:
    sys.stdout = sys.__stdout__
buffer.getvalue()
`);
        return {output:String(output) , error:''};
    }
    catch(err){
        return {output:'' , error:String(err).split('\n').filter((line)=>line.trim()!=='').slice(-1)[0] ?? 'the code failed'};
    }
}

// each test gives the input on stdin (python) or as the input variable (javascript) , the printed text must match
export async function runProgram(language:'python' | 'javascript' , code:string , testCases:CodeTestCase[]){
    const tests: TestResult[] = [];
    for(const testCase of testCases){
        const result = language==='python' ? await runPython(code , testCase.input) : await runJavaScript(code , testCase.input);
        tests.push({...testCase , output:result.output , error:result.error , isPassed:result.error==='' && sameOutput(result.output , testCase.expectedOutput)});
    }
    return tests;
}

// a csv becomes the table "data" , the first row has the column names
export function csvToTable(csvText:string): DatasetTable{
    const rows = csvText.replaceAll('\r\n' , '\n').split('\n').filter((line)=>line.trim()!=='').map((line)=>line.split(',').map((cell)=>cell.trim().replace(/^"(.*)"$/ , '$1')));
    const [columns , ...values] = rows;
    return {name:'data' , columns:columns ?? [] , rows:values.map((row)=>row.map((cell)=>cell!=='' && !isNaN(Number(cell)) ? Number(cell) : cell))};
}

function sortedRows(rows:SqlCell[][]){
    return rows.map((row)=>JSON.stringify(row)).sort();
}

// sql.js is sqlite in the browser , the table is made fresh for every run
export async function runSql(query:string , table:DatasetTable , expectedRows:SqlCell[][] , isOrderImportant:boolean){
    const SQL = await initSqlJs({locateFile:()=>sqlWasmUrl});
    const database = new SQL.Database();
    try{
        database.run(`CREATE TABLE ${table.name} (${table.columns.map((column)=>`"${column}"`).join(', ')})`);
        const insert = database.prepare(`INSERT INTO ${table.name} VALUES (${table.columns.map(()=>'?').join(', ')})`);
        table.rows.forEach((row)=>insert.run(row));
        insert.free();
        const results = database.exec(query);
        const last = results[results.length - 1];
        const rows: SqlCell[][] = last ? last.values.map((row)=>row.map((cell)=>cell instanceof Uint8Array ? null : cell)) : [];
        const isPassed = isOrderImportant ? JSON.stringify(rows)===JSON.stringify(expectedRows) : JSON.stringify(sortedRows(rows))===JSON.stringify(sortedRows(expectedRows));
        return {rows , columns:last ? last.columns : [] , error:'' , isPassed};
    }
    catch(err){
        return {rows:[] , columns:[] , error:String(err) , isPassed:false};
    }
    finally{
        database.close();
    }
}
