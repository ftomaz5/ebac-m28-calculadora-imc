import { useState } from 'react';
import FormularioImc from './components/FormularioImc';
import TabelaImc, { classificarImc } from './components/TabelaImc';

function App() {
    const [altura, setAltura] = useState('');
    const [peso, setPeso] = useState('');

    const alturaEmMetros = Number(String(altura).replace(',', '.'));
    const pesoEmKg = Number(String(peso).replace(',', '.'));
    const dadosValidos = alturaEmMetros > 0 && pesoEmKg > 0;

    const imc = dadosValidos ? pesoEmKg / (alturaEmMetros * alturaEmMetros) : null;
    const classificacao = imc ? classificarImc(imc) : null;

    return (
        <main className="container">
            <h1 className="titulo">Calculadora de IMC</h1>

            <FormularioImc
                altura={altura}
                peso={peso}
                onAlturaChange={setAltura}
                onPesoChange={setPeso}
            />

            {imc && (
                <div className="resultado">
                    <p>Seu IMC é <strong>{imc.toFixed(2)}</strong></p>
                    <p>Classificação: <strong>{classificacao.descricao}</strong></p>
                </div>
            )}

            <TabelaImc imc={imc} />
        </main>
    );
}

export default App;
