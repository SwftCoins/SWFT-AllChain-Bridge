import baseApi from '../api/baseApi'


const failureExchange = async (params) => {
    if (params && params.currentNode && typeof params.currentNode === 'string') {
        params.currentNode = params.currentNode.replace(/^https?:\/\//, '');
    }
    baseApi.failureExchange(
        params
    ).then(result => {
        console.log(result)
    })
}
export default failureExchange