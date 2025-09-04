// nVampeta 3.0 - Versão de Alta Performance com IntersectionObserver e MutationObserver
(function () {

    const nVampeta = {
        nVampetaImgs: [
            'https://i.imgur.com/meT1G7T.jpg', 'https://i.imgur.com/scpspdR.jpg',
            'https://i.imgur.com/097JazL.jpg', 'https://i.imgur.com/8CzMjuC.jpg',
            'https://i.imgur.com/wSDz4VJ.jpg', 'https://i.imgur.com/B8tOwat.jpg',
            'https://i.imgur.com/TVmRwJ4.jpg', 'https://i.imgur.com/CM1nPI8.jpg',
            'https://i.imgur.com/xhcfSst.jpg', 'https://i.imgur.com/rangHmZ.jpg',
            'https://i.imgur.com/edVhcjS.jpg', 'https://i.imgur.com/WdPhUqm.jpg',
            'https://i.imgur.com/n1BBZlf.jpg', 'https://i.imgur.com/xIEoPac.jpg',
            'https://i.imgur.com/yy3DwnX.gif', 'https://i.imgur.com/hd0BUJm.jpg',
            'https://i.imgur.com/HE4dSil.jpg', 'https://i.imgur.com/A3JJUut.jpg',
            'https://i.imgur.com/i4XKBvD.jpg', 'https://i.imgur.com/XveMAVe.jpg',
            'https://i.imgur.com/epuUjge.jpg', 'https://i.imgur.com/IT1VLti.jpg',
            'https://i.imgur.com/l412AZq.jpg', 'https://i.imgur.com/sPdWGaK.jpg',
            'https://i.imgur.com/PQ3bg1q.jpg', 'https://i.imgur.com/DeQ0qo3.jpg',
            'https://i.imgur.com/wFi3HXs.jpg', 'https://i.imgur.com/PCm1v57.jpg',
            'https://i.imgur.com/Oxs2AHZ.jpg', 'https://i.imgur.com/SKKwYtQ.jpg',
            'https://i.imgur.com/rfSvENU.jpg', 'https://i.imgur.com/qguMH00.jpg',
            'https://i.imgur.com/4Jh46kV.jpg'
        ] as string[],

        // Armazena as imagens que já foram processadas para evitar repetições
        processedImages: new WeakSet<HTMLImageElement>(),

        /**
         * Substitui uma imagem específica pela do Vampeta, mantendo as dimensões.
         * @param imageElement A imagem a ser substituída.
         */
        replaceImage: function(imageElement: HTMLImageElement): void {
            // Se a imagem já foi trocada, não faz nada.
            if (this.nVampetaImgs.includes(imageElement.src)) {
                return;
            }

            const w = imageElement.width;
            const h = imageElement.height;
            const randomImg = this.nVampetaImgs[Math.floor(Math.random() * this.nVampetaImgs.length)];

            imageElement.src = randomImg;
            if (w > 0) imageElement.style.width = `${w}px`;
            if (h > 0) imageElement.style.height = `${h}px`;

            // Marca a imagem como processada
            this.processedImages.add(imageElement);
        },

        /**
         * Configura o IntersectionObserver para substituir imagens de forma "preguiçosa" (lazy).
         */
        initLazyLoadObserver: function(): IntersectionObserver {
            const observerOptions = {
                root: null, // Observa a viewport
                rootMargin: '0px 0px 200px 0px', // Carrega a imagem 200px antes de ela entrar na tela
                threshold: 0.01
            };

            const intersectionObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const image = entry.target as HTMLImageElement;
                        this.replaceImage(image);
                        // Para de observar a imagem depois que ela foi trocada
                        observer.unobserve(image);
                    }
                });
            }, observerOptions);

            return intersectionObserver;
        },

        /**
         * Inicia o MutationObserver para observar novas imagens adicionadas à página.
         * @param lazyLoadObserver A instância do IntersectionObserver para aplicar às novas imagens.
         */
        initMutationObserver: function(lazyLoadObserver: IntersectionObserver): void {
            const mutationObserver = new MutationObserver(mutations => {
                mutations.forEach(mutation => {
                    mutation.addedNodes.forEach(node => {
                        // Verifica se o nó adicionado é um elemento
                        if (node.nodeType === 1) {
                            const element = node as HTMLElement;
                            // Procura por imagens dentro do nó adicionado
                            element.querySelectorAll<HTMLImageElement>('img').forEach(img => {
                                if (!this.processedImages.has(img)) {
                                    lazyLoadObserver.observe(img);
                                }
                            });
                        }
                    });
                });
            });

            // Começa a observar o corpo do documento por mudanças
            mutationObserver.observe(document.body, {
                childList: true,
                subtree: true
            });
        }
    };

    /**
     * Função principal que inicia todos os observadores.
     */
    function run(): void {
        if (!document.body) {
            // Se o body ainda não existe, espera um pouco
            window.addEventListener('DOMContentLoaded', run);
            return;
        }

        const lazyLoadObserver = nVampeta.initLazyLoadObserver();

        // Aplica o lazy loading às imagens que já existem na página
        document.querySelectorAll<HTMLImageElement>('img').forEach(img => {
            if (!nVampeta.processedImages.has(img)) {
                lazyLoadObserver.observe(img);
            }
        });

        // Inicia o observador de mutações para pegar novas imagens
        nVampeta.initMutationObserver(lazyLoadObserver);
    }

    run();

})();