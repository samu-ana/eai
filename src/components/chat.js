window.setChat = () => {
    const container = document.createDocumentFragment();
    const contactList = contacts || [];

    if (contactList.length === 0) {
        console.warn("A lista window.contacts está vazia!");
    }

    const chatTabs = createElement('div', { class: 'tabs' }, 
        createElement('button', { id: 'default_tab', class: 'btn-01' + (activeAppTab === 'default_tab' ? ' active' : '') }, 'Conversas'),
        createElement('button', { id: 'archived_tab', class: 'btn-01' + (activeAppTab === 'archived_tab' ? ' active' : '') }, 'Guardados'),
    );

    const title = createElement('h2', {}, 'Conversas');

    const chatsGroup = createElement('section', { class: 'chatsGroup' });

    contactList.forEach(data => {
        const hasMessages = data.messages && data.messages.length > 0;
        const lastMessage = hasMessages ? data.messages[data.messages.length - 1] : { date: '00/00/0000 00:00', content: '' };

        const dateParts = lastMessage.date ? lastMessage.date.split(' ') : ['--', '--'];
        const msgDate = dateParts[0];
        const msgHour = dateParts[1];
        const maxChars = 30; 
        const truncatedContent = lastMessage.content.length > maxChars 
            ? lastMessage.content.substring(0, maxChars) + '...' 
            : lastMessage.content;

        const el = createElement('div', { class: 'msg' }, 
            createElement('span', { className: 'msr msg-more' }, 'more_horiz'),
            createElement('div', { class: 'msg-head' }, 
                createElement('h3', { class: 'contact-name' }, data.name),
                createElement('span', { class: 'msg-date' }, msgDate),
            ),
            createElement('div', { class: 'msg-body' }, 
                createElement('div', {}, 
                    createElement('span', { className: 'msr msg-status' }, lastMessage.status),
                    createElement('p', { class: 'msg-content' }, truncatedContent),
                ),
                createElement('span', { class: 'msg-hour' }, msgHour),
            ),
        );

        chatsGroup.append(el);
    });

    container.append(chatTabs, title, chatsGroup);
    return container;
}