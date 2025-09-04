// nVampeta 2.0 - Versão com TypeScript
(function () {

    const nVampeta = {
        nVampetaBackgrounds: [
            'http://www.away.com.br/nvampeta/bg1.png'
        ] as string[],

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

        handleImages: function (lstImgs: string[], time: number): void {
            document.querySelectorAll<HTMLImageElement>('img').forEach(item => {
                if (!lstImgs.includes(item.src)) {
                    const h = item.height;
                    const w = item.width;

                    const replaceImage = (imgElement: HTMLImageElement) => {
                        const randomImg = lstImgs[Math.floor(Math.random() * lstImgs.length)];
                        imgElement.src = randomImg;
                        if (w > 0) imgElement.style.width = w + 'px';
                        if (h > 0) imgElement.style.height = h + 'px';
                    };

                    if (h > 0 && w > 0) {
                        replaceImage(item);
                    } else {
                        item.addEventListener('load', () => {
                            if (!lstImgs.includes(item.src)) {
                                replaceImage(item);
                            }
                        }, { once: true });
                    }
                }
            });

            if (time > 0) {
                setTimeout(() => this.handleImages(lstImgs, time), time);
            }
        },

        handleLogo: function (bgImgs: string[]): void {
            const selectors = [
                '[class*=logo]', '[class*=header]', '[id*=header]', '[id*=logo]',
                '[class*=logo] span', '[class*=header] span', '[id*=header] span',
                '[class*=logo] h1', '[class*=header] h1', '[id*=header] h1',
                '[class*=logo] a', '[class*=header] a', '[id*=header] a'
            ];

            document.querySelectorAll<HTMLElement>(selectors.join(',')).forEach(item => {
                const backgroundImg = window.getComputedStyle(item).backgroundImage;
                if (backgroundImg && backgroundImg !== 'none' && !bgImgs.some(bg => backgroundImg.includes(bg))) {
                    const randomBg = bgImgs[Math.floor(Math.random() * bgImgs.length)];
                    item.style.backgroundImage = `url(${randomBg})`;
                    item.style.backgroundPosition = '0 0';
                    item.style.backgroundRepeat = 'no-repeat';
                    item.style.backgroundSize = 'contain';
                }
            });
        }
    };

    function run(): void {
        nVampeta.handleImages(nVampeta.nVampetaImgs, 3000);
        nVampeta.handleLogo(nVampeta.nVampetaBackgrounds);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }

})();