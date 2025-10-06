import axios from 'axios'

export async function getGoogleAccount(accessToken: string) {
  try {
    const res = await axios.get('https://www.googleapis.com/userinfo/v2/me', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })

    return res.data
  } catch (e) {
    throw e
  }
}
