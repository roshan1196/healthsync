const KEY = 'healthsync_user'
export default {
  signIn: ({email,pass}) => {
    localStorage.setItem(KEY, JSON.stringify({email,token:'mock-token'}))
    return Promise.resolve()
  },
  signOut: () => { localStorage.removeItem(KEY); return Promise.resolve() },
  currentUser: () => JSON.parse(localStorage.getItem(KEY) || 'null')
}
