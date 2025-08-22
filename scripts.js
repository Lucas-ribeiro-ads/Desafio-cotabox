// dados inciais


let labels = ["Santos Araujo", "Juan Freitas", "Jose Silva", "Thais Silva"];
let data =[10, 12, 25, 30];

const ctx = document.getElementById('myChart').getContext('2d')
let myChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: labels, 
        datasets: [{
        data: data,
        backgroundColor:["#00b5e2", "#007bff", "#8e44ad", "#95a5a6", "#e74c3c"]
        }]
    },

    options: {
        animation: {
            animateRotate: true, animateScale: true
        }
    }
    });

    //função para adicionar dados a tabela

    function addData(){
        const firstName = document.getElementById('Primeiro nome').value
        const lastName = document.getElementById('Sobrenome').value
        const participation = document.getElementById('participação')

    }

        if(!firstName || lastName || !participation){
            alert("Todos os campos são obrigatórios");
            return;
        }

    // atualizar tabela

    const table = document.getElementById('tabela').getElementsByTagName('tbody')[0];
    const newRow = table.insertRow();
    newRow.insertCell(0).innerText = table.rows.length;
    newRow.insertCell(1).innerText = firstName;
    newRow.insertCell(2).innerText = lastName;
    newRow.insertCell(3).innerHTML =`
        <div class="progress-bar">
          <div class="progress-fill" style="width:${participation}%"></div>
        </div> ${participation}%
      `;


        // atualizar gráfico

    labels.push(firstName + "" + lastName);
    data.push(Number(participation));
    myChart.update();

    // limpa os inputs

    document.getElementById(firstName). value = "";
    document.getElementById(lastName). value = "";
    document.getElementsByid(participation). value = ""; 

    
    

