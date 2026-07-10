
document.addEventListener('DOMContentLoaded', () => {

    document.getElementById('cep').addEventListener('blur', (evento)=> {
        const elemento = evento.target;
        const cepInformado = elemento.value;

        if(!(cepInformado.length === 8 ))
            return;


        fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
            .then(response => response.json())
            .then(data => { 

                if(!data.error){

                    document.getElementById('estado').value = data.estado;
                    document.getElementById('cidade').value = data.localidade;
                    document.getElementById('bairro').value = data.bairro;
                    document.getElementById('logradouro').value = data.logradouro;
                    
                    const SalvarIf = document.getElementById('SvIf');
                    
                    SalvarIf.addEventListener('click', () => {
                        
                        localStorage.setItem('cep', document.getElementById('cep').value);
                        console.log(`salvo com sucesso ${cep}`)
                    })
                }
                
                else{
                    alert("Cep não encontrado")
                }
                
            })

            .catch(error => console.error('erro ao buscar', error));

    })

})


document.addEventListener('DOMContentLoaded', () => {
    const InfoSalva = localStorage.getItem('cep');

    document.getElementById('cep').value = InfoSalva;

    
})