import React from 'react'

interface Props { tags: string[]; active: string | null; onSelect: (tag: string | null) => void }

const TagFilter: React.FC<Props> = ({ tags, active, onSelect }) => {
    if (tags.length === 0) return null
    return (
        <div className="tag-filter">
            <button className={'filter-btn' + (!active ? ' active' : '')} onClick={() => onSelect(null)}>All</button>
            {tags.map(tag => (
                <button key={tag} className={'filter-btn' + (active === tag ? ' active' : '')} onClick={() => onSelect(tag)}>{tag}</button>
            ))}
        </div>
    )
}

export default TagFilter
