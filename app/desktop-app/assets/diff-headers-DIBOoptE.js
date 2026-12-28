var e=[`diff --git`,`index `,`--- `,`+++ `,`similarity `,`rename `,`new file`,`deleted file`];function t(e){let t=e.trim();return t.includes(`→`)&&/^\S.*→\s*\S+$/.test(t)&&!/^[+\-@]/.test(t)}function n(n){let r=n.split(`
`),i=0;for(;i<r.length;i+=1){let n=r[i];if(n.startsWith(`@@`)||!(n.trim()===``||t(n)||e.some(e=>n.startsWith(e))))break}return r.slice(i).join(`
`)}export{n as t};