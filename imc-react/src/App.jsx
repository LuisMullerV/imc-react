import { useState } from "react";

function App() {
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState("");

  function calcularClassificacao(valor) {
    if (!valor || Number.isNaN(valor)) return "";

    if (valor < 18.5) return "Magreza";
    if (valor < 24.9) return "Peso normal";
    if (valor < 29.9) return "Sobrepeso";
    if (valor < 34.9) return "Obesidade grau I";
    if (valor < 39.9) return "Obesidade grau II";
    return "Obesidade grau III";
  }

  function handleSubmit(e) {
    e.preventDefault();

    const alturaNum = parseFloat(altura.replace(",", "."));
    const pesoNum = parseFloat(peso.replace(",", "."));

    if (!alturaNum || !pesoNum || alturaNum <= 0 || pesoNum <= 0) {
      setImc(null);
      setClassificacao("");
      alert("Preencha altura e peso com valores válidos.");
      return;
    }

    const valorImc = pesoNum / (alturaNum * alturaNum);
    const arredondado = Number(valorImc.toFixed(2));

    setImc(arredondado);
    setClassificacao(calcularClassificacao(arredondado));
  }

  function handleLimpar() {
    setAltura("");
    setPeso("");
    setImc(null);
    setClassificacao("");
  }

  return (
    <div className="page">
      <header className="header">
        <h1>Calculadora de IMC</h1>
        <p className="subtitle">
          Informe sua altura e peso para descobrir seu Índice de Massa Corporal.
        </p>
      </header>

      <main className="content">
        {/* CARD DO FORMULÁRIO */}
        <section className="card form-card">
          <h2>Preencha seus dados</h2>
          <form onSubmit={handleSubmit} className="form">
            <div className="field">
              <label htmlFor="altura">
                Altura <span>(em metros)</span>
              </label>
              <input
                id="altura"
                type="text"
                placeholder="Ex: 1.70"
                value={altura}
                onChange={(e) => setAltura(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="peso">
                Peso <span>(em kg)</span>
              </label>
              <input
                id="peso"
                type="text"
                placeholder="Ex: 70"
                value={peso}
                onChange={(e) => setPeso(e.target.value)}
              />
            </div>

            <div className="buttons">
              <button type="submit" className="btn primary">
                Calcular IMC
              </button>
              <button
                type="button"
                className="btn ghost"
                onClick={handleLimpar}
              >
                Limpar
              </button>
            </div>
          </form>

          <p className="hint">
            * Use ponto ou vírgula para separar decimais (ex: 1.68 ou 1,68).
          </p>
        </section>

        {/* CARD DO RESULTADO */}
        <section className="card result-card">
          <h2>Resultado</h2>

          {imc === null ? (
            <p className="no-result">
              Preencha os campos ao lado e clique em{" "}
              <strong>"Calcular IMC"</strong>.
            </p>
          ) : (
            <>
              <div className="imc-value">
                <span>Seu IMC é</span>
                <strong>{imc}</strong>
              </div>

              <div className="imc-class">
                <span>Classificação</span>
                <strong>{classificacao}</strong>
              </div>
            </>
          )}
        </section>

        {/* TABELA DE CLASSIFICAÇÃO */}
        <section className="card table-card">
          <h2>Tabela de Classificação</h2>

          <table className="imc-table">
            <thead>
              <tr>
                <th>IMC</th>
                <th>Classificação</th>
              </tr>
            </thead>
            <tbody>
              <tr className={imc && imc < 18.5 ? "active-row" : ""}>
                <td>Menor que 18,5</td>
                <td>Magreza</td>
              </tr>
              <tr className={imc && imc >= 18.5 && imc <= 24.9 ? "active-row" : ""}>
                <td>18,5 a 24,9</td>
                <td>Peso normal</td>
              </tr>
              <tr className={imc && imc >= 25 && imc <= 29.9 ? "active-row" : ""}>
                <td>25,0 a 29,9</td>
                <td>Sobrepeso</td>
              </tr>
              <tr className={imc && imc >= 30 && imc <= 34.9 ? "active-row" : ""}>
                <td>30,0 a 34,9</td>
                <td>Obesidade grau I</td>
              </tr>
              <tr className={imc && imc >= 35 && imc <= 39.9 ? "active-row" : ""}>
                <td>35,0 a 39,9</td>
                <td>Obesidade grau II</td>
              </tr>
              <tr className={imc && imc >= 40 ? "active-row" : ""}>
                <td>Maior ou igual a 40</td>
                <td>Obesidade grau III</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>

      <footer className="footer">
        <span>Projeto IMC em React · EBAC</span>
      </footer>
    </div>
  );
}

export default App;
