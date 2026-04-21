export const Buttons = ({ pagina, setPagina }) => {
    return (
    <> 
            <button className={pagina === 0 ? 'active' : ''} onClick={() => setPagina(0)}>Pagina 1</button>
            <button className={pagina === 1 ? 'active' : ''} onClick={() => setPagina(1)}>Pagina 2</button>
            <button className={pagina === 2 ? 'active' : ''} onClick={() => setPagina(2)}>Pagina 3</button>
        </>
)}


export default Buttons;