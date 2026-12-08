function FormularioImc({ altura, peso, onAlturaChange, onPesoChange }) {
    return (
        <form className="formulario" onSubmit={(evento) => evento.preventDefault()}>
            <label className="formulario__campo">
                Altura (m)
                <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="Ex.: 1.75"
                    value={altura}
                    onChange={(evento) => onAlturaChange(evento.target.value)}
                />
            </label>

            <label className="formulario__campo">
                Peso (kg)
                <input
                    type="number"
                    step="0.1"
                    min="0"
                    placeholder="Ex.: 70"
                    value={peso}
                    onChange={(evento) => onPesoChange(evento.target.value)}
                />
            </label>
        </form>
    );
}

export default FormularioImc;
