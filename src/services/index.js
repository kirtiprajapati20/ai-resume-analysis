import axios from 'axios'
import constant from '../constant'
export default {
    ANALYZE_RESUME: (data) => {
        return new Promise(async (resolve, reject) => {
            try {
                const response = await axios.post(constant.BASE_URL + '/analyze', data)
                resolve(response.data)
            } catch (error) {
                reject(error)
            }
        })
    },
}