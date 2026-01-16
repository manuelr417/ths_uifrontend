import './MainList.css';
import imagen from './imagen.png';

function MainList({ selectedItem, loading, items, handleClick }) {
    return (
        <div className={`item-list ${selectedItem || loading ? 'shrink' : ''}`}>
            {/* List Section */}
            {items.map(item => (
                <div
                    key={item.text_id}
                    className="item"
                    onClick={() => handleClick(item)}
                >
                    <div className="item-header">
                        <img src={imagen} className="app-imagen" alt="imagen" />
                        <span className="item-label">Tweet</span>
                    </div>
                    <div className="item-content">
                        {item.t_context}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default MainList;