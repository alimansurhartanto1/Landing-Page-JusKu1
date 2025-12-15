// 1. DATA WHATSAPP
const phoneNumber = '62881012713528';
// Pesan sesuai yang muncul di error: "hal apakah semua pesanan ready"
const message = 'halo boleh minta list menu yang ready'; 
const encodedMessage = encodeURIComponent(message);
const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;


// 2. TERAPKAN KE TOMBOL "LEARN MORE"
const learnMoreCta = document.getElementById('learnMoreCta');
if (learnMoreCta) {
    learnMoreCta.href = whatsappUrl;
    learnMoreCta.target = '_blank';
}

// 3. TERAPKAN KE FLOATING CTA "Hubungi Kami"
// (Yang sebelumnya ID-nya adalah whatsapp-cta)
const floatingCta = document.getElementById('whatsapp-cta');
if (floatingCta) {
    floatingCta.href = whatsappUrl;
    floatingCta.target = '_blank';
}



const gcfe = document.querySelector('.gcfe');
const ocfe = document.querySelector('.ocfe');
const pcfe = document.querySelector('.pcfe');
const green = document.querySelector('.green');
const orange = document.querySelector('.orange');
const pink = document.querySelector('.pink');

gcfe.addEventListener('click', ()=>{
    green.style.opacity = '1'
    green.style.transform = 'rotate(0deg)'

    pink.style.opacity = '0'
    pink.style.transform = 'rotate(-90deg)'
    orange.style.opacity = '0'
    orange.style.transform = 'rotate(-90deg)'
})

ocfe.addEventListener('click', ()=>{
    orange.style.opacity = '1'
    orange.style.transform = 'rotate(0deg)'

    pink.style.opacity = '0'
    pink.style.transform = 'rotate(-90deg)'
    green.style.opacity = '0'
    green.style.transform = 'rotate(-90deg)'
})

pcfe.addEventListener('click', ()=>{
    pink.style.opacity = '1'
    pink.style.transform = 'rotate(0deg)'

    green.style.opacity = '0'
    green.style.transform = 'rotate(-90deg)'
    orange.style.opacity = '0'
    orange.style.transform = 'rotate(-90deg)'
})

