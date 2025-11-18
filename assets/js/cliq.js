document.getElementById("btnEnviar").addEventListener("click", async () => {
    const texto = document.getElementById("resumo").value.trim();
    const canal = document.getElementById("canal").value;

    if (!texto) {
        alert("Preencha o resumo antes de enviar!");
        return;
    }

    try {
        const resposta = await fetch("http://localhost:3000/send", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ canal, texto })
        });

        if (resposta.ok) {
            alert("Mensagem enviada com sucesso!");
            document.getElementById("resumo").value = ""; // limpa textarea
        } else {
            const erro = await resposta.text();
            alert("Erro ao enviar: " + erro);
        }
    } catch (erro) {
        alert("Erro de comunicação: " + erro);
    }
});
