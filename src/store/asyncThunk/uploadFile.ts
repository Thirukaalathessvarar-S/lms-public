import {putStorageFile} from '../../helpers/backend_helper.ts'
import {fileTypeOf} from '../../utils/fileCheck.ts'
import type {ApiBody , StoredFile , UploadLink} from '../../interfaces/types.ts'

// used inside the save thunks : ask the api for a link , send the file there , keep what the api gave back (C34)
export async function uploadFile(file:File , askLink:(announced:{name:string; type:string; sizeBytes:number})=>Promise<ApiBody>): Promise<StoredFile>{
    const linkBody = await askLink({name:file.name , type:fileTypeOf(file) ?? '' , sizeBytes:file.size});
    const link: UploadLink = linkBody.data;
    await putStorageFile(link.uploadUrl , file , link.contentType);
    return link.file;
}
