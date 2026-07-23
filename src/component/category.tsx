
import { category } from '../consts/const'
import type { CategoryKey } from '../type/type'
import CategoriLi from './categoriLi'

const Category = () => {
    const keyOfCategory =  Object.keys(category) as CategoryKey[]
  return (
    <div className='group w-full hidden h-fit flex-col group-hover:flex absolute top-10 left-0 transition-all'>
      {
      keyOfCategory.map((k, i) => (
            <CategoriLi colName={k} key={i}  />
          ))
          }
    </div>
  )
}

export default Category
