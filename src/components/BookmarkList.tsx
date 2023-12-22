import React from 'react'
import { Bookmark } from '../types'

interface Props { bookmarks: Bookmark[]; onDelete: (id: string) => void }

const BookmarkList: React.FC<Props> = ({ bookmarks, onDelete }) => {
    if (bookmarks.length === 0) return <p className="empty">No bookmarks yet</p>

    return (
        <div className="bookmark-list">
            {bookmarks.map(bm => (
                <div key={bm.id} className="bookmark-item">
                    <img className="favicon" src={bm.favicon} alt="" />
                    <div className="bookmark-info">
                        <a href={bm.url} target="_blank" rel="noopener noreferrer" className="bookmark-title">{bm.title}</a>
                        <span className="bookmark-url">{bm.url}</span>
                        {bm.description && <p className="bookmark-desc">{bm.description}</p>}
                        <div className="bookmark-tags">
                            {bm.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                        </div>
                    </div>
                    <button className="delete-btn" onClick={() => onDelete(bm.id)}>×</button>
                </div>
            ))}
        </div>
    )
}

export default BookmarkList
