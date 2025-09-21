
    let count =0
    const result = document.getElementById('res')
    const btn = document.getElementById('btn')
    const task = document.getElementById('task')
    
     //const li = document.createElement('li')

    btn.addEventListener('click',function(){

        const li = document.createElement('li')  // isko andar rkhe tb ul ke andar line by line append hoga
 
        if(count<5){
             fetch(`https://api.adviceslip.com/advice`)
    .then(function(response){
        return response.json()
    })
    .then(function(data){
        //console.log(data)
        li.innerHTML += data.slip.advice
        task.appendChild(li)
    })
    count ++;
}

        else{
            task.innerHTML=" "
            const li = document.createElement('li')
            li.innerHTML = "Aapka 5 advice pura ho chuka hai, ab aapko khud hi sochna padega"
            task.appendChild(li)
            count=0
          



        }
    })

   
    
