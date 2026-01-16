import './AppFooter.css';
import AppPagination from "./AppPagination";



function AppFooter({currentPage, totalItems, itemPerPage, setCurrentPage}) {
    return (
        <footer className="App-footer" >
            {/* Pagination Section */}
            <AppPagination
                currentPage={currentPage}
                totalItems={totalItems}
                itemsPerPage={itemPerPage}
                setCurrentPage={setCurrentPage}
            />

            {/* Team Information Section */}
            <section className="team-section" style={{marginBottom: '20px', marginTop: '20px', color: '#333333'}}>
                <h3>Meet Our Team</h3>
                <ul>
                    <li><strong>Moisés Robles</strong> - Lead Developer & Project Manager</li>
                    <li><strong>Angelo Ruiz, Celimar Deida, Marianyelis Jiménez </strong> - UI/UX Designer</li>
                    <li><strong>Moisés Robles, Fabiola Montañez</strong> - Backend Developer</li>
                </ul>
            </section>
        </footer>
    );
}

export default AppFooter;
