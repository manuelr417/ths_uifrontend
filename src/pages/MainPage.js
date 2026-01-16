import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MainList from "../mainMenu/mainPageList/MainList";
import SideDescription from "../mainMenu/mainPageList/SideDescription";
import './MainPage.css';
import AppFooter from "../mainMenu/AppFooter";
import AppHeader from "../mainMenu/AppHeader";

const apiUrl = process.env.REACT_APP_API_URL;

const MainPage = () => {
    const [totalItems, setTotalItems] = useState(0);
    const [selectedItem, setSelectedItem] = useState(null);
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemPerPage = 8

    useEffect(() => {
        axios.get(`/classified/count`)
            .then(response => {
                setTotalItems(response.data.total);
            })
            .catch(error => {
                console.error('Error fetching total item count:', error);
            });
    }, []);

    // Get data from endpoint and add it to list
    useEffect(() => {
        axios.get(`/classified/page`, {
            params: {
                page: currentPage,  // the page number you want to fetch
                amt: itemPerPage    // the amount of items per page
            }
        })
            .then(response => {
                const data = response.data;
                const listItems = [];
                for (let i = 0; i < data.length; i++) {
                    listItems.push({
                        text_id: data[i].text_id,
                        t_context: data[i].t_context,
                        health: data[i].health,
                        misinformation: data[i].misinformation
                    })
                }
                console.log(listItems)
                setItems(listItems);
            })
            .catch(error => {
                console.error(error);
            });
    }, [currentPage]);

    const handleClick = (item) => {
        console.log(item)
        setLoading(true)
        axios.get(`/classified/${item.text_id}`)
            .then(response => {
                console.log(response)
                const data = response.data
                const ref = data.references;
                let reference = undefined
                if (ref !== undefined) {
                    reference = getReferences(ref)
                }

                const research = {
                    'name': item.t_context,
                    'health': data.health,
                    'misinformation': data.misinformation,
                    'description': data.chroma_value,
                    'reference': reference,
                }
                setSelectedItem(research);
                setLoading(false);
                console.log(research)
            })
            .catch(error => {
                console.error(error)
                setLoading(false);

            });

    };

    const closeWindow = () => {
        setSelectedItem(null);
    };

    const getReferences = (references) => {
        const referenceList = []
        for (let i = 0; i < references.length; i++) {
            referenceList.push(
                <p
                    key={"reference_"+i}
                    className="reference"
                >
                    {references[i]}
                </p>
            )
        }

        return referenceList
    }

    return (
        <div>
            <AppHeader/>
            <div className="app-container">
                <MainList
                    selectedItem = {selectedItem}
                    loading= {loading}
                    items = {items}
                    handleClick = {handleClick}/>
                {/* Side Window Section*/}
                {(<SideDescription
                        selectedItem={selectedItem}
                        closeWindow={closeWindow}
                        loading={loading}
                    />
                )}
            </div>
            <AppFooter
                currentPage={currentPage}
                totalItems={totalItems}
                itemPerPage = {itemPerPage}
                setCurrentPage={setCurrentPage}
            />
        </div>
    );
};


export default MainPage;
