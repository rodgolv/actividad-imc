import { useState, useEffect } from "react";

const Calculadora = () => {
    const [peso, setPeso] = useState("");
    const [altura, setAltura] = useState("");
    const [imc, setImc] = useState(null);
    const [categoria, setCategoria] = useState("");
    const [error, setError] = useState("");

    const obtenerCategoria = (valorImc) => {
        if (valorImc < 18.5) {
            return "Bajo peso";
        }

        if (valorImc < 25) {
            return "Peso normal";
        }

        if (valorImc < 30) {
            return "Sobrepeso";
        }

        return "Obesidad";
    };

    useEffect(() => {
        const p = parseFloat(peso);
        const a = parseFloat(altura);

        if (Number.isFinite(p) && Number.isFinite(a) && p > 0 && a > 0) {
            setError("");
            const alturaEnMetros = a / 100;
            const imcCalculado = p / (alturaEnMetros * alturaEnMetros);
            const imcFormateado = imcCalculado.toFixed(2);

            setImc(imcFormateado);
            setCategoria(obtenerCategoria(imcCalculado));
        } else {
            setImc(null);
            setCategoria("");
            if (peso !== "" || altura !== "") {
                setError("Introduce peso y altura válidos (mayores que 0).");
            } else {
                setError("");
            }
        }
    }, [peso, altura]);

    return (
        <div>
            <label htmlFor="peso">Peso (kg)</label>
            <input
                id="peso"
                type="number"
                placeholder="Peso en kg"
                value={peso}
                onChange={(e) => setPeso(e.target.value)}
                min="0"
                step="0.1"
                aria-describedby="peso-desc"
            />

            <label htmlFor="altura">Altura (cm)</label>
            <input
                id="altura"
                type="number"
                placeholder="Altura en cm"
                value={altura}
                onChange={(e) => setAltura(e.target.value)}
                min="0"
                step="0.1"
                aria-describedby="altura-desc"
            />

            {error && (
                <p role="alert" style={{ color: "#b00020" }}>
                    {error}
                </p>
            )}

            {imc !== null && <p>Tu IMC es: {imc}</p>}
            {categoria && <p>Categoría: {categoria}</p>}
        </div>
    );
};

export default Calculadora;