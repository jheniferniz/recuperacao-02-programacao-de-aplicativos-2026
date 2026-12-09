let visitas = [
    {
        id: 1,
        empresa: "Cerâmica Vale Azul",
        cidade: "Tijucas",
        area: "Produção",
        turma: "DS 2026",
        responsavel: "Ana Ribeiro",
        data: "2026-12-15",
        horario: "08:30",
        vagas: 20,
        observacoes: "Usar calçado fechado."
    },
    {
        id: 2,
        empresa: "Centro Logístico Horizonte",
        cidade: "Itajaí",
        area: "Logística",
        turma: "LOG 2026",
        responsavel: "Marcos Lima",
        data: "2026-12-17",
        horario: "13:45",
        vagas: 16,
        observacoes: ""
    }
];

function cadastrarObjetos() {

    var empresa = document.getElementById("empresa").value;
    var cidade = document.getElementById("cidade").value;
    var area = document.getElementById("area").value;
    var turma = document.getElementById("turma").value;
    var responsavel = document.getElementById("responsavel").value;
    var data = document.getElementById("data").value;
    var horario = document.getElementById("horaio").value;
    var vagas = document.getElementById("vagas").value;
    var observacoes = document.getElementById("observacoes").value;





    var novoObjeto  = {
        empresa : empresa,
        cidade : cidade,
        area : area,
        turma : turma,
        responsavel : responsavel,
        data : data,
        horario : horario,
        vagas : vagas,
        observacoes : observacoes
    }
    


   visitas.push(novoObjeto);


mostrarVisitas()


}


function mostrarVisitas () {
   const visitasHtml = document.getElementById("lista-visitas")

   visitasHtml.innerHTML = "";

   for(var visitas of visitas.reverse()) {
       const dataFormatada = visitas.data.split("-").reverse().join("/");

       visitasHtml.innerHTML += `
         <li> 


                   <span class="empresa">${visitas.empresa}</span>
                   <h3>${visitas.nome}</h3>
                    <p class="cidade">${objeto.cidade} - ${dataFormatada}</p>
                    <p>${visitas.area}</p>
                    <p>${visitas.turma}</p>
                    <p>${visitas.responsavel}</p>
                    <p>${visitas.horario}</p>
                    <p>${visitas.vagas}</p>
                    <p>${visitas.observacoes}</p>
       <li>

       `;
   }
}







