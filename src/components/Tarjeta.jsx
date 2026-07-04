const Tarjeta = ({ personaje }) => {
    const { nombre, profesion, descripcion, imagen } = personaje;
    return (
        <div className="card">
            <img src={imagen} alt={nombre} />
            <h2>{nombre}</h2>
            <h3>{profesion}</h3>
            <p>{descripcion}</p>
        </div>
    )
}

export { Tarjeta }