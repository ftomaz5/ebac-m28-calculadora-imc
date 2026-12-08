export const faixas = [
    { min: 0, max: 18.5, descricao: 'Abaixo do peso' },
    { min: 18.5, max: 25, descricao: 'Peso normal' },
    { min: 25, max: 30, descricao: 'Sobrepeso' },
    { min: 30, max: 35, descricao: 'Obesidade grau I' },
    { min: 35, max: 40, descricao: 'Obesidade grau II' },
    { min: 40, max: Infinity, descricao: 'Obesidade grau III' }
];

export function classificarImc(imc) {
    return faixas.find((faixa) => imc >= faixa.min && imc < faixa.max);
}

function textoFaixa({ min, max }) {
    if (min === 0) return `Menor que ${max}`;
    if (max === Infinity) return `${min} ou mais`;
    return `${min} a ${(max - 0.1).toFixed(1)}`;
}

function TabelaImc({ imc }) {
    const faixaAtual = imc ? classificarImc(imc) : null;

    return (
        <table className="tabela">
            <thead>
                <tr>
                    <th>IMC</th>
                    <th>Classificação</th>
                </tr>
            </thead>
            <tbody>
                {faixas.map((faixa) => (
                    <tr
                        key={faixa.descricao}
                        className={faixaAtual === faixa ? 'tabela__linha--ativa' : ''}
                    >
                        <td>{textoFaixa(faixa)}</td>
                        <td>{faixa.descricao}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default TabelaImc;
