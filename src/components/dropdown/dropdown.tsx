
import React, { useState } from 'react';

const options2 = ['Math', 'Science', 'History', 'English'];

const Dropdown: React.FC = () => {
    const [selected2, setSelected2] = useState(options2[0]);

    return (
        <div>
            <br />
            <label>
                Course:
                <select value={selected2} onChange={e => setSelected2(e.target.value)}>
                    {options2.map(option => {
                        return (
                            <option key={option} value={option}>{option}</option>
                        );
                    })}
                </select>
            </label>
            <br />
            <div>
                Selected: {selected2}
            </div>
        </div>
    );
};

export default Dropdown;