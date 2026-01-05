// script.js - Lógica para modales, recomendaciones y partículas

// Recomendaciones para cada rol
const recommendations = {
    'HELPER': {
        title: '🛡️ RECOMENDACIONES - HELPER',
        items: [
            {
                name: 'Juan Pérez',
                role: 'Ex Helper en ServerCraft',
                comment: 'ANDRES_SOLI99 demostró gran paciencia y conocimiento al ayudar a nuevos jugadores. Siempre disponible y resolviendo dudas de forma clara.',
                rating: 5
            },
            {
                name: 'María González',
                role: 'Administradora Principal',
                comment: 'Excelente helper, siempre con actitud positiva. Manejó tickets de soporte con eficiencia y profesionalismo.',
                rating: 5
            },
            {
                name: 'Carlos Rodríguez',
                role: 'Jugador Veterano',
                comment: 'Me ayudó cuando era nuevo en el servidor. Muy amable y explicó todo detalladamente. ¡Recomendado 100%!',
                rating: 5
            }
        ]
    },
    'MODERADOR': {
        title: '⚔️ RECOMENDACIONES - MODERADOR',
        items: [
            {
                name: 'Ana Martínez',
                role: 'Owner de MegaNetwork',
                comment: 'Como moderador fue impecable. Mantuvo el orden en el chat, aplicó las reglas con justicia y nunca abusó de sus permisos.',
                rating: 5
            },
            {
                name: 'Luis Fernández',
                role: 'Co-Admin',
                comment: 'ANDRES_SOLI99 manejó situaciones difíciles con madurez. Sabe cuándo ser estricto y cuándo ser flexible. Gran moderador.',
                rating: 5
            },
            {
                name: 'Sofia Torres',
                role: 'Moderadora Senior',
                comment: 'Trabajar con él fue genial. Muy organizado con los reportes y siempre comunicativo con el equipo.',
                rating: 5
            }
        ]
    },
    'ADMINISTRADOR': {
        title: '📣 RECOMENDACIONES - ADMINISTRADOR',
        items: [
            {
                name: 'Roberto Sánchez',
                role: 'Owner de EliteServ',
                comment: 'Fue mi mano derecha como admin. Configuró plugins complejos, gestionó el staff y tomó decisiones inteligentes. Un verdadero profesional.',
                rating: 5
            },
            {
                name: 'Patricia Ruiz',
                role: 'Co-Owner',
                comment: 'Administrador ejemplar. Organizó eventos increíbles y siempre estuvo al tanto de las actualizaciones del servidor.',
                rating: 5
            },
            {
                name: 'Miguel Ángel Castro',
                role: 'Developer',
                comment: 'Como admin supo coordinar muy bien con el equipo técnico. Entiende de configuraciones y sabe lo que hace.',
                rating: 5
            }
        ]
    },
    'ORGANIZACIÓN': {
        title: '🏢 RECOMENDACIONES - ORGANIZACIÓN',
        items: [
            {
                name: 'Elena Vargas',
                role: 'Owner de NetworkPro',
                comment: 'Lo contraté para organizar mi servidor desde cero. El resultado superó mis expectativas. Estructuró todo perfectamente.',
                rating: 5
            },
            {
                name: 'David López',
                role: 'Gerente de Comunidad',
                comment: 'Increíble capacidad organizativa. Creó sistemas de rangos, economía y jerarquía del staff de forma profesional.',
                rating: 5
            },
            {
                name: 'Carmen Jiménez',
                role: 'Consultora de Servidores',
                comment: 'ANDRES_SOLI99 tiene visión estratégica. Sabe cómo hacer que un servidor sea exitoso desde la planificación inicial.',
                rating: 5
            }
        ]
    }
};

function openModal(role) {
    const modal = document.getElementById('modalOverlay');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const data = recommendations[role];
    modalTitle.textContent = data.title;
    let bodyHTML = '<div class="recommendations-list">';
    data.items.forEach(item => {
        const stars = '★'.repeat(item.rating);
        bodyHTML += `
            <div class="recommendation-card">
                <div class="rec-header">
                    <div>
                        <div class="rec-name">${item.name}</div>
                        <div class="rec-role">${item.role}</div>
                    </div>
                    <div class="rec-stars">${stars}</div>
                </div>
                <div class="rec-comment">"${item.comment}"</div>
            </div>
        `;
    });
    bodyHTML += '</div>';
    modalBody.innerHTML = bodyHTML;
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function openContactsModal() {
    const modal = document.getElementById('modalOverlay');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    modalTitle.textContent = '📱 MIS CONTACTOS';
    modalBody.innerHTML = `
        <div style="display: grid; gap: 30px; padding: 30px 0;">
            <a href="mailto:tu@email.com" class="contact-link" style="background: linear-gradient(135deg, rgba(255, 215, 0, 0.2) 0%, rgba(255, 165, 0, 0.15) 100%); backdrop-filter: blur(10px); border: 3px solid #FFD700; color: #FFD700; padding: 25px 35px; border-radius: 20px; text-decoration: none; font-weight: 900; font-size: 22px; transition: all 0.4s ease; display: flex; align-items: center; gap: 20px; box-shadow: 0 8px 30px rgba(255, 215, 0, 0.3), inset 0 0 20px rgba(255, 215, 0, 0.1); position: relative; overflow: hidden;">
                <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%); border-radius: 15px; display: flex; align-items: center; justify-content: center; font-size: 32px; box-shadow: 0 5px 15px rgba(255, 215, 0, 0.4);">✉️</div>
                <div style="text-align: left; flex: 1;">
                    <div style="font-size: 20px; margin-bottom: 8px; text-shadow: 0 0 10px rgba(255, 215, 0, 0.5);">Email</div>
                    <div style="font-size: 15px; opacity: 0.85; font-weight: normal; color: #FFA500;">tu@email.com</div>
                </div>
                <span style="font-size: 28px; text-shadow: 0 0 10px rgba(255, 215, 0, 0.8);">→</span>
            </a>
            <a href="https://discord.com/users/retro.xitt" target="_blank" class="contact-link" style="background: linear-gradient(135deg, rgba(88, 101, 242, 0.2) 0%, rgba(71, 82, 196, 0.15) 100%); backdrop-filter: blur(10px); border: 3px solid #5865F2; color: #fff; padding: 25px 35px; border-radius: 20px; text-decoration: none; font-weight: 900; font-size: 22px; transition: all 0.4s ease; display: flex; align-items: center; gap: 20px; box-shadow: 0 8px 30px rgba(88, 101, 242, 0.3), inset 0 0 20px rgba(88, 101, 242, 0.1); position: relative; overflow: hidden;">
                <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #5865F2 0%, #4752C4 100%); border-radius: 15px; display: flex; align-items: center; justify-content: center; font-size: 32px; box-shadow: 0 5px 15px rgba(88, 101, 242, 0.4);">💬</div>
                <div style="text-align: left; flex: 1;">
                    <div style="font-size: 20px; margin-bottom: 8px; text-shadow: 0 0 10px rgba(88, 101, 242, 0.8);">Discord</div>
                    <div style="font-size: 15px; opacity: 0.85; font-weight: normal; color: #a5b0ff;">retro.xitt</div>
                </div>
                <span style="font-size: 28px; text-shadow: 0 0 10px rgba(88, 101, 242, 0.8);">→</span>
            </a>
            <a href="https://wa.me/573219169860" target="_blank" class="contact-link" style="background: linear-gradient(135deg, rgba(37, 211, 102, 0.2) 0%, rgba(18, 140, 126, 0.15) 100%); backdrop-filter: blur(10px); border: 3px solid #25D366; color: #fff; padding: 25px 35px; border-radius: 20px; text-decoration: none; font-weight: 900; font-size: 22px; transition: all 0.4s ease; display: flex; align-items: center; gap: 20px; box-shadow: 0 8px 30px rgba(37, 211, 102, 0.3), inset 0 0 20px rgba(37, 211, 102, 0.1); position: relative; overflow: hidden;">
                <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #25D366 0%, #128C7E 100%); border-radius: 15px; display: flex; align-items: center; justify-content: center; font-size: 32px; box-shadow: 0 5px 15px rgba(37, 211, 102, 0.4);">💚</div>
                <div style="text-align: left; flex: 1;">
                    <div style="font-size: 20px; margin-bottom: 8px; text-shadow: 0 0 10px rgba(37, 211, 102, 0.8);">WhatsApp</div>
                    <div style="font-size: 15px; opacity: 0.85; font-weight: normal; color: #5edb91;">+57 321 916 9860</div>
                </div>
                <span style="font-size: 28px; text-shadow: 0 0 10px rgba(37, 211, 102, 0.8);">→</span>
            </a>
        </div>
        <style>
            .contact-link::before {
                content: '';
                position: absolute;
                top: 0;
                left: -100%;
                width: 100%;
                height: 100%;
                background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
                transition: left 0.6s;
            }
            .contact-link:hover::before {
                left: 100%;
            }
            .contact-link:hover {
                transform: translateY(-8px) scale(1.03);
                box-shadow: 0 15px 50px rgba(255, 215, 0, 0.6);
                border-color: rgba(255, 255, 255, 0.5);
            }
        </style>
    `;
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function closeModal() {
    const modal = document.getElementById('modalOverlay');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

document.getElementById('modalOverlay').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

document.querySelectorAll('.role-card').forEach(card => {
    card.addEventListener('click', function() {
        const role = this.querySelector('.role-title').textContent;
        openModal(role);
    });
});

// Animación de entrada para las cards
const cards = document.querySelectorAll('.role-card');
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);
cards.forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});
// Animación fadeInUp
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Efecto de partículas en el fondo
function createParticle() {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.width = '2px';
    particle.style.height = '2px';
    particle.style.background = '#FFD700';
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.left = Math.random() * window.innerWidth + 'px';
    particle.style.top = '-10px';
    particle.style.opacity = Math.random();
    particle.style.zIndex = '-1';
    document.body.appendChild(particle);
    const duration = 3000 + Math.random() * 2000;
    const start = Date.now();
    function animate() {
        const elapsed = Date.now() - start;
        const progress = elapsed / duration;
        if (progress < 1) {
            particle.style.top = (progress * window.innerHeight) + 'px';
            particle.style.opacity = 1 - progress;
            requestAnimationFrame(animate);
        } else {
            particle.remove();
        }
    }
    animate();
}
setInterval(createParticle, 300);
