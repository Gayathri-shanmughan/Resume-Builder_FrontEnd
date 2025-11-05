import axios from "axios";
const commonAPI=async (httpMethod,url,reqBody)=>{
    const regConfig={
        method:httpMethod,
        url:url,
        data:reqBody
    }
    return axios(regConfig).then(res=>{
        return res;
    }).catch(err=>{
        return err;
    })
}
export default commonAPI;

