import React, {useState} from 'react'
import {DropdownButton, Dropdown} from 'react-bootstrap'
import Flag from 'react-world-flags'

const langs = [
    {iso2 : 'KR', label: 'Korean'},
    {iso2 : 'JP', label: 'Japanese'},
    {iso2 : 'CN', label: 'Chinese'},
    {iso2 : 'US', label: 'English'}
]

const LanguageSelecter = () => {
        const [selected, setSelected] = useState(langs[0]);
  return (
    <DropdownButton title={
        <span>
            <Flag code={selected.iso2} style={{height: 16}} />
            {selected.label}
        </span>
    } 
    id='language-selector'
    variant='outline-secondary'>
        {
            langs.map(item => 
                <Dropdown.Item key={item.iso2} onClick={() => setSelected(item)}>
                    <Flag code={item.iso2} style={{height: 16, marginRight: 10}} />
                    <span>{item.label}</span>
                </Dropdown.Item>
            )
        }
    </DropdownButton>
  )
}

export default LanguageSelecter
