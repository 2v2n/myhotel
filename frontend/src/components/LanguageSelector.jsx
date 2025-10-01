import React, { useState } from 'react'
import { Dropdown, DropdownButton } from 'react-bootstrap'
import { RiArrowDownSLine } from "react-icons/ri";
import Flag from 'react-world-flags'

const langs = [
    { iso2: "KR" , label: "Korean"},
    { iso2: "JP" , label: "Japan"},
    { iso2: "CN" , label: "Chinese"},
    { iso2: "US" , label: "English"}
]

const LanguageSelector = () => {

  const [ selected , setSelected ] = useState(langs[0]);  

  return (
    <DropdownButton
      id="lang-dropdown"
      noCaret
      title={ 
        <span className="d-inline-flex align-items-center gap-2">
            <Flag code={selected.iso2} 
                  style={{ width: 25 }} />
               {selected.label}   
        </span>
      }
      variant="outline-default"
      size="sm"
    >
      {
         langs.map(item => (
            <Dropdown.Item key={item.iso2} onClick={()=>setSelected(item)}>
                <Flag code={item.iso2} 
                  style={{ width: 25 }} />
               {item.label}      
            </Dropdown.Item>
         ))
      }
    </DropdownButton>    
  )
}

export default LanguageSelector