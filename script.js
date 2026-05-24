document.addEventListener('DOMContentLoaded', () => {
    console.log("EFOOTX Website Loaded Successfully!");

    
    const winnersBtn = document.getElementById('winnersBtn');
    const winnersSidebar = document.getElementById('winnersSidebar');
    const closeSidebar = document.getElementById('closeSidebar');

    if(winnersBtn && winnersSidebar && closeSidebar) {
        winnersBtn.addEventListener('click', () => {
            
            winnersBtn.classList.add('rotate-ball');

            setTimeout(() => {
                winnersSidebar.classList.add('active');
                winnersBtn.classList.remove('rotate-ball'); // ഐക്കൺ പഴയ പടിയാക്കാൻ
            }, 1000); 
        });

        closeSidebar.addEventListener('click', () => {
            winnersSidebar.classList.remove('active');
        });
    }
});