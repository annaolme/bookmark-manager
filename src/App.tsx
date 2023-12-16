import React, { useState, useEffect } from 'react'
import { Bookmark } from './types'
import BookmarkForm from './components/BookmarkForm'
import BookmarkList from './components/BookmarkList'
import TagFilter from './components/TagFilter'

const App: React.FC = () => {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>(() => {
        const saved = localStorage.getItem('bookmarks')
        return saved ? JSON.parse(saved) : []
    })
    const [search, setSearch] = useState('')
    const [activeTag, setActiveTag] = useState<string | null>(null)
    const [showForm, setShowForm] = useState(false)

    useEffect(() => {
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks))
    }, [bookmarks])

    const addBookmark = (bm: Omit<Bookmark, 'id' | 'createdAt' | 'favicon'>) => {
        const newBm: Bookmark = {
            ...bm,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            favicon: `https://www.google.com/s2/favicons?domain=${new URL(bm.url).hostname}`
        }
        setBookmarks(prev => [newBm, ...prev])
        setShowForm(false)
    }

    const deleteBookmark = (id: string) => {
        setBookmarks(prev => prev.filter(b => b.id !== id))
    }

    const allTags = [...new Set(bookmarks.flatMap(b => b.tags))]

    const filtered = bookmarks
        .filter(b => activeTag ? b.tags.includes(activeTag) : true)
        .filter(b => {
            if (!search) return true
            const q = search.toLowerCase()
            return b.title.toLowerCase().includes(q) || b.url.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)
        })

    return (
        <div className="app">
            <header>
                <h1>Bookmarks</h1>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                    {showForm ? 'Cancel' : '+ Add'}
                </button>
            </header>
            {showForm && <BookmarkForm onAdd={addBookmark} />}
            <input className="search-input" placeholder="Search bookmarks..." value={search} onChange={e => setSearch(e.target.value)} />
            <TagFilter tags={allTags} active={activeTag} onSelect={setActiveTag} />
            <BookmarkList bookmarks={filtered} onDelete={deleteBookmark} />
        </div>
    )
}

export default App
