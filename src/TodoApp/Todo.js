import React, { useState } from 'react';
import './Todo.css';

function Todo() {
    const [items, setItems] = useState([
        { id: 1, text: 'Shoes' },
        { id: 2, text: 'Watches' }
    ]);
    const [inputText, setInputText] = useState('');
    const [editingItem, setEditingItem] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputText.trim().length > 0) {
            if (editingItem) {
                setItems(items.map(item =>
                    item.id === editingItem ? { ...item, text: inputText.trim() } : item
                ));
                setEditingItem(null);
            } else {
                const newId = items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
                setItems([...items, { id: newId, text: inputText.trim() }]);
            }
            setInputText('');
        } else {
            alert('Please, enter an item');
        }
    };

    const deleteItem = (id) => {
        setItemToDelete(id);
        setShowDeleteConfirm(true);
    };

    const confirmDelete = () => {
        if (itemToDelete) {
            setItems(items.filter(item => item.id !== itemToDelete));
            setItemToDelete(null);
            setShowDeleteConfirm(false);
        }
    };

    const cancelDelete = () => {
        setItemToDelete(null);
        setShowDeleteConfirm(false);
    };

    const startEdit = (item) => {
        setEditingItem(item.id);
        setInputText(item.text);
    };

    const filteredItems = items.filter(item =>
        item.text.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className='body'>
            <header className="main-header">
                <h1>TODO-LIST APP</h1>
            </header>

            <main className="main-component">
                <section className="card">
                    <div className="card-header">
                        <div className="card-header-form">
                            <form onSubmit={handleSubmit} className="form">
                                <input
                                    type="text"
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    className="form-control"
                                    placeholder="Enter item here..."
                                />
                                <input type="submit" className="btn-submit" value={editingItem ? "Update" : "Add"} />
                            </form>
                        </div>
                        <div className="card-header-search">
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="form-control"
                                placeholder="Search Item"
                            />
                        </div>
                    </div>
                    <div className="card-body">
                        <ul className="item-lists">
                            {filteredItems.map(item => (
                                <li key={item.id} className="list-group-item">
                                    {item.text}
                                    <div className="list-actions">
                                        <button
                                            className="btn btn-danger"
                                            onClick={() => deleteItem(item.id)}
                                        >
                                            Delete
                                        </button>
                                        <button
                                            className="btn btn-edit"
                                            onClick={() => startEdit(item)}
                                        >
                                            Edit
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            </main>

            <footer className="footer">
                <p>&copy; 2025. Simple TODO APP finally done with this</p>
            </footer>
            {showDeleteConfirm && (
                <div className="confirm-dialog">
                    <div className="confirm-content">
                        <p>Are you sure you want to delete this item?</p>
                        <button onClick={confirmDelete} className='yes'>Yes</button>
                        <button onClick={cancelDelete} className='no'>No</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Todo;
