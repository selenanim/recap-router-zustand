
import { useMainStore } from '../store/mainStore'

function ProfilePage() {
  const name = useMainStore(state => state.name)
  const sum = useMainStore(state => state.sum)
  const result = useMainStore(state=> state.result)
  return (
    <div>
      ProfilePage
      <p>{name}</p>
      <p>result: {result}</p>
      <button onClick={sum}>Sum</button>

    </div>
  
  )
}

export default ProfilePage