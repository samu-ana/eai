window.setProfile = () => {
    const container = document.createDocumentFragment();
    
    const postsList = window.postDatas || [];
    
    const personalData = createElement('section', { id: 'personalData' }, 
        createElement('div', { class: 'profile-image' },
            createElement('span', { className: 'msr' }, 'add_a_photo')
        ),
        createElement('label', { for: 'userName' }, 'Nome de Perfil:'),
        createElement('div', { class: 'input-container' },
            createElement('input', { type: 'text', id: 'userName' })
        ),
        createElement('label', { for: 'userSocialName' }, 'Nome Social:'),
        createElement('div', { class: 'input-container' },
            createElement('input', { type: 'text', id: 'userSocialName' })
        ),
        createElement('label', { for: 'userEmail' }, 'Email:'),
        createElement('div', { class: 'input-container' },
            createElement('input', { type: 'text', id: 'userEmail' })
        ),
        createElement('label', { for: 'userPassword' }, 'Senha:'),
        createElement('div', { class: 'input-container' },
            createElement('input', { type: 'text', id: 'userPassword' })
        )
    );
    
    const subtitle = createElement('h2', {}, 'Publicações');

    const allPosts = createElement('section', { id: 'allPosts' },
        ...postsList
            .filter(data => data && data.type === 'img')
            .map(data => {
                const tags = data.tags ? data.tags.split(' ') : [];
                const el = createElement('div', { class: 'post' },
                    createElement('span', { class: 'msr close-post' }, 'close'),
                    createElement('div', { class: 'post-head'},
                        createElement('h3', { class: 'post-user' }, data.user || ''),
                        createElement('span', { class: 'post-date' }, data.date || ''),
                    ),
                    createElement('div', { class: 'post-img', src: data.src || data.url || '' }),
                    createElement('div', { class: 'post-text' },
                        ...tags.map(t => createElement('span', { class: 'post-tag' }, t)),
                        createElement('h3', { class: 'post-title' }, data.title || ''),
                        createElement('p', { class: 'post-desc' }, data.description || ''),
                    )
                );
                el.dataset.code = data.code;
                return el;
            }),
        createElement('button', { class: 'btn-03 more' }, 'Mais')
    );

    // Renderiza apenas posts do tipo "video"
    const allVideos = createElement('section', { id: 'allVideos' },
        ...postsList
            .filter(data => data && data.type === 'video')
            .map(data => {
                const tags = data.tags ? data.tags.split(' ') : [];
                const el = createElement('div', { class: 'video' },
                    createElement('span', { class: 'msr close-post' }, 'close'),
                    createElement('div', { class: 'post-head'},
                        createElement('h3', { class: 'post-user' }, data.user || ''),
                        createElement('span', { class: 'post-date' }, data.date || ''),
                    ),
                    createElement('div', { class: 'post-video', src: data.src || data.url || '', controls: true }),
                    createElement('div', { class: 'post-text' },
                        ...tags.map(t => createElement('span', { class: 'post-tag' }, t)),
                        createElement('h3', { class: 'post-title' }, data.title || ''),
                        createElement('p', { class: 'post-desc' }, data.description || ''),
                    )
                );
                el.dataset.code = data.code;
                return el;
            }),
        createElement('button', { class: 'btn-03 more' }, 'Mais')
    );
    
    container.append(personalData, subtitle, allPosts, allVideos);
    return container;
};