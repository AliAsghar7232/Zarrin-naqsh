
import { NavLink } from 'react-router-dom'

const Notfound = () => {
  return (
    <div className='flex justify-center items-center mt-30 gap-10 flex-col'>
      <p className='text-4xl'>صفحه مورد نظر شما یافت نشد!</p>
      <NavLink  to="/mainPage/home">
        بازگشت
      </NavLink>
    </div>
  )
}

export default Notfound
