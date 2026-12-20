import { useEffect, useState } from 'react'
import * as categoryService from '../services/categoryService'
import './TaskFilters.css'

const areas = [
  'Manama',
  'Muharraq',
  'Riffa',
  'Isa Town',
  'Hamad Town',
  'Sitra',
  'Budaiya',
  'Juffair',
  'Seef',
  'Other',
]

function TaskFilters({ filters, onChange }) {
  const [categories, setCategories] = useState([])
  const [searchText, setSearchText] = useState(filters.search)

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await categoryService.index()
        setCategories(data)
      } catch {
        setCategories([])
      }
    }

    loadCategories()
  }, [])

  function handleSearch(event) {
    event.preventDefault()
    onChange({ ...filters, search: searchText.trim() })
  }

  function handleSelect(event) {
    onChange({ ...filters, [event.target.name]: event.target.value })
  }

  return (
    <div className='task-filters'>
      <form className='task-filters-search' onSubmit={handleSearch}>
        <input
          type='text'
          placeholder='Search tasks...'
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
        <button type='submit'>Search</button>
      </form>

      <div className='task-filters-selects'>
        <select name='category' value={filters.category} onChange={handleSelect}>
          <option value=''>All categories</option>
          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>

        <select name='paymentType' value={filters.paymentType} onChange={handleSelect}>
          <option value=''>Any payment</option>
          <option value='per_task'>Per task</option>
          <option value='per_hour'>Per hour</option>
        </select>

        <select name='area' value={filters.area} onChange={handleSelect}>
          <option value=''>All areas</option>
          {areas.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>

        <select name='sort' value={filters.sort} onChange={handleSelect}>
          <option value='newest'>Newest</option>
          <option value='oldest'>Oldest</option>
          <option value='price_high'>Highest price</option>
          <option value='price_low'>Lowest price</option>
        </select>
      </div>
    </div>
  )
}

export default TaskFilters
