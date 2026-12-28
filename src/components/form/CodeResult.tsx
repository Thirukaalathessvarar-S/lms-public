import type {CodeResultProps} from '../../interfaces/types.ts'

const SHOWN_ROWS = 10;

export function CodeResult({run , isSql} : CodeResultProps){
    const passed = run.passedTests.filter(Boolean).length;

    return(
        <div className="fact-panel">
            {run.error!=='' && <p className="error-text"><i className="fa-solid fa-triangle-exclamation"></i> {run.error}</p>}
            {!isSql && <p className="card-title">{passed} of {run.passedTests.length} tests pass</p>}
            {run.tests.map((test , index)=>(
                <p key={index} className="small-text wrap-anywhere"><i className={test.isPassed ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-xmark'}></i> Test {index + 1} {test.isPassed ? 'passes' : 'fails'}{test.isHidden ? ', hidden test' : `, printed: ${test.output || test.error || 'nothing'}`}</p>
            ))}
            {isSql && run.error==='' &&
                <>
                    <p className="card-title"><i className={run.passedTests[0] ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-xmark'}></i> {run.passedTests[0] ? 'These are the right rows' : 'These are not the right rows yet'}</p>
                    <pre className="code-box">{[run.columns , ...run.rows.slice(0 , SHOWN_ROWS)].map((row)=>row.join(' | ')).join('\n')}</pre>
                    {run.rows.length > SHOWN_ROWS && <p className="small-text">First {SHOWN_ROWS} of {run.rows.length} rows</p>}
                </>
            }
        </div>
    )
}
