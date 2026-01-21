import { useState } from 'react'
import { CheckboxRow } from './components/CheckboxRow'
import Divider from './components/Divider'
import { Button } from './components/Button'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const [pages, setPages] = useState([
    { id: 1, label: "Page 1", checked: false },
    { id: 2, label: "Page 2", checked: false },
    { id: 3, label: "Page 3", checked: false },
    { id: 4, label: "Page 4", checked: false },
    { id: 5, label: "Page 5", checked: false },
    { id: 6, label: "Page 6", checked: false },
  ]);
  const allChecked = pages.every(p => p.checked);

  const toggleAll = () => {
    const newValue = !allChecked;
    setPages(pages.map(p => ({ ...p, checked: newValue })));
  };

  const togglePage = (id: number) => {
    setPages(pages.map(p =>
      p.id === id ? { ...p, checked: !p.checked } : p
    ));
  };

  return (
    <>
      <div className="relative w-[578px] h-[794px] bg-[#FFFFFF]">
        <div className='absolute 
                        top-[85px] left-[104px] 
                        w-[370px]
                        h-auto 
                        flex flex-col
                        gap-[0px]
                        py-[10px]
                        border border-[#EEEEEE]
                        rounded-[6px]
                        bg-white 
                        shadow-card'>
          <CheckboxRow
            label="All pages"
            checked={allChecked}
            onToggle={toggleAll}
          />
          
          <Divider />

          <div className="max-h-[168px] overflow-y-auto scrollbar-hide">
            {pages.map(page => (
              <CheckboxRow
                key={page.id}
                label={page.label}
                checked={page.checked}
                onToggle={() => togglePage(page.id)}
              />
            ))}
          </div>
          
          <Divider />

          <div className="px-[15px] py-[10px]">
            <Button />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
