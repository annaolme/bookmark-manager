import React, { useState } from 'react'

interface Props {
    onAdd: (bm: { url: string; title: string; description: string; tags: string[] }) => void
}

const BookmarkForm: React.FC<Props> = ({ onAdd }) => {
    const [url, setUrl] = useState('')
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [tagInput, setTagInput] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!url || !title) return
        const tags = tagInput.split(',').map(t => t.trim()).filter(Boolean)
        onAdd({ url, title, description, tags })
        setUrl(''); setTitle(''); setDescription(''); setTagInput('')
    }

    return (
        <form className="bookmark-form" onSubmit={handleSubmit}>
            <input placeholder="URL" value={url} onChange={e => setUrl(e.target.value)} required />
            <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
            <input placeholder="Description (optional)" value={description} onChange={e => setDescription(e.target.value)} />
            <input placeholder="Tags (comma separated)" value={tagInput} onChange={e => setTagInput(e.target.value)} />
            <button type="submit" className="btn btn-primary">Save Bookmark</button>
        </form>
    )
}

export default BookmarkForm
