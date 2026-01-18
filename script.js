document.addEventListener('DOMContentLoaded', async () => {
    const projectsTable = document.querySelector(".projects__table");
    
    try {
        const response = await fetch('./data/projects.json');
        const data = await response.json();
        
        console.log(data);
        console.log(projectsTable);

        Object.values(data).forEach(element => {
            if(element.link != '') {
                projectsTable.innerHTML +=             
                    `
                    <div class="projects__table__row">
                        <p>${element.name}</p>
                        <p>${element.type}</p>
                        <p>${element.date}</p>
                        <span class='last__block'>
                            <p>${element.prject_type}</p>
                            <a href="${element.link}">
                                <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 13.5 17.8662" width="100%" height="100%" fill="none" customFrame="#000000">
                                    <path id="Vector 10" d="M0.5 0L0.5 15L0 15L0 14.5L12 14.5L12 15.5L-0.5 15.5L-0.5 0L0.5 0ZM8.0359 15L8.0359 12.134L13 15L8.0359 17.866L8.0359 15L9.0359 15L9.0359 17L8.5359 17L8.2859 16.567L11.75 14.567L12 15L11.75 15.433L8.2859 13.433L8.5359 13L9.0359 13L9.0359 15L8.0359 15ZM8.5359 15L8.5359 13L12 15L8.5359 17L8.5359 15Z" fill="rgb(255,255,255)" fill-rule="nonzero" transform="matrix(1,0,0,-1,0.5,17.8662)"/>
                                </svg>
                            </a>
                        </span>
                    </div>
                    `
            } else {
                projectsTable.innerHTML +=             
                    `
                    <div class="projects__table__row">
                        <p>${element.name}</p>
                        <p>${element.type}</p>
                        <p>${element.date}</p>
                        <span class='last__block'>
                            <p>${element.prject_type}</p>
                            <a href="#"></a>
                        </span>
                    </div>
                    `
            }
            
            
        });
        
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
    }
});