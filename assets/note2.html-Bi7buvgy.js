import{_ as i}from"./plugin-vue_export-helper-DlAUqK2U.js";import{r as a,o as t,c as l,a as e,b as n,d as o,w as c,e as d}from"./app-HAuYrgCw.js";const r="/assets/image-20241115213347331-Bk7WFnui.png",p="/assets/image-20240404173439745-DeYHt9xp.png",m="/assets/image-20240407155234695-7NEfnLtQ.png",u="/assets/1712962768897-14c5a7cb-83fd-41d8-a986-ddcf39649a7e-BQXPdHfH.png",v={},g=e("h2",{id:"本质-私密仓库的内容推送到公开仓库",tabindex:"-1"},[e("a",{class:"header-anchor",href:"#本质-私密仓库的内容推送到公开仓库"},[e("span",null,"本质：私密仓库的内容推送到公开仓库")])],-1),h=e("p",null,[n("不想直接公开源代码，可以使用的 "),e("strong",null,[e("u",null,"私有仓库")]),n(" 存放源代码，再推送到公开仓库")],-1),b=e("h2",{id:"_1-生成部署用的-ssh-key",tabindex:"-1"},[e("a",{class:"header-anchor",href:"#_1-生成部署用的-ssh-key"},[e("span",null,[n("1. 生成部署用的 "),e("code",null,"SSH KEY")])])],-1),_=e("code",null,"id_rsa_xx",-1),y=e("code",null,"id_rsa_xx.pub",-1),k=d('<h3 id="_2-在控制台公开仓库部署key2-在控制台公开仓库部署key" tabindex="-1"><a class="header-anchor" href="#_2-在控制台公开仓库部署key2-在控制台公开仓库部署key"><span>2. 在控制台公开仓库部署KEY2. 在控制台公开仓库部署KEY</span></a></h3><figure><img src="'+r+'" alt="image-20241115213347331" tabindex="0" loading="lazy"><figcaption>image-20241115213347331</figcaption></figure><p>注意勾选<code>Allow write access</code>，这样才能把私有仓库的内容写入</p><h3 id="_3-新建一个私密仓库" tabindex="-1"><a class="header-anchor" href="#_3-新建一个私密仓库"><span>3. 新建一个私密仓库</span></a></h3><figure><img src="'+p+`" alt="image-20240404173439745" tabindex="0" loading="lazy"><figcaption>image-20240404173439745</figcaption></figure><h3 id="_4-更改deploy-to-blog-yml文件" tabindex="-1"><a class="header-anchor" href="#_4-更改deploy-to-blog-yml文件"><span>4. 更改<code>deploy_to_blog.yml</code>文件</span></a></h3><p>:::</p><h4 id="对应的推送代码的参考" tabindex="-1"><a class="header-anchor" href="#对应的推送代码的参考"><span>对应的推送代码的参考</span></a></h4><p>把这段内容粘贴到<code>deploy_to_blog.yml</code>里面，替换掉之前的内容（之前模版内会有一个<code>deploy_to_blog.yml</code>，但是只适用于公开仓库）</p><div class="language-bash line-numbers-mode" data-ext="sh" data-title="sh"><pre class="language-bash"><code><span class="token comment"># .github/workflows/deploy_to_blog.yml</span>

name: Build and Deploy to gh-pages of another repository

permissions:
  contents: <span class="token function">write</span>

on:
<span class="token comment"># 每当 push 到 main 分支时触发部署</span>

  push:
    branches: <span class="token punctuation">[</span>main<span class="token punctuation">]</span>

  jobs:
    build-and-deploy:
    concurrency: ci-<span class="token variable">\${{ github.ref }</span><span class="token punctuation">}</span>
    runs-on: ubuntu-latest
    steps:

   - name: checkout
     uses: actions/checkout@v3

   - name: <span class="token function">node</span> switch
     uses: actions/setup-node@v3
     with:
       node-version: <span class="token string">&#39;18.x&#39;</span>
       registry-url: <span class="token string">&#39;https://registry.npmjs.org&#39;</span>

   - name: Install and Build
     run: <span class="token operator">|</span>
     <span class="token function">npm</span> <span class="token function">install</span>
     <span class="token function">npm</span> run docs:build

   - name: Deploy
     uses: JamesIves/github-pages-deploy-action@v4
     with:
       clean: <span class="token boolean">true</span> <span class="token comment"># 默认清除，可以不配置</span>
       branch: gh-pages <span class="token comment"># 默认分支，可不配置</span>
       repository-name: AndersonHJB/blog <span class="token comment"># 提交的目的仓库</span>
       ssh-key:<span class="token variable">\${{ secrets.BLOG_PRIVATE_KEY }</span><span class="token punctuation">}</span> <span class="token comment"># 私钥配置在当前仓库中(settings/secrets and variables/actions/secrets),公钥配置在目的仓库中(settings/Deploy keys)</span>
       <span class="token comment"># 名称要和github中书写的一致</span>
       folder: src/.vuepress/dist <span class="token comment"># 需要提交的目录文件</span>
       clean-exclude: <span class="token operator">|</span>
       CNAME
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><figure><img src="`+m+'" alt="" tabindex="0" loading="lazy"><figcaption></figcaption></figure><details class="hint-container details"><summary>（配置好`.git`文件到origin main branch即可）</summary><figure><img src="'+u+'" alt="" tabindex="0" loading="lazy"><figcaption></figcaption></figure></details><p>✅完成✅</p>',13);function f(x,E){const s=a("RouteLink");return t(),l("div",null,[g,h,b,e("p",null,[n("见 "),o(s,{to:"/zh/Lilya/program/note1/#%E6%96%B9%E6%B3%95%E4%BA%8C%EF%BC%9A%E7%94%9F%E6%88%90%60id_rsa_xx%60%E5%92%8C%60id_rsa_xx.pub%60"},{default:c(()=>[n("创建本地密钥生成"),_,n("和"),y]),_:1})]),k])}const Y=i(v,[["render",f],["__file","note2.html.vue"]]),K=JSON.parse('{"path":"/zh/Lilya/program/note2.html","title":"网站内容加密","lang":"zh-CN","frontmatter":{"title":"网站内容加密","isOriginal":false,"tag":["半原创"],"icon":"/ico/Secret.png","description":"本质：私密仓库的内容推送到公开仓库 不想直接公开源代码，可以使用的 私有仓库 存放源代码，再推送到公开仓库 1. 生成部署用的 SSH KEY 见 2. 在控制台公开仓库部署KEY2. 在控制台公开仓库部署KEY image-20241115213347331image-20241115213347331 注意勾选Allow write access，...","head":[["meta",{"property":"og:url","content":"https://github.com/Heijingmei/Heijingmei.github.io/zh/Lilya/program/note2.html"}],["meta",{"property":"og:site_name","content":"BH工作室"}],["meta",{"property":"og:title","content":"网站内容加密"}],["meta",{"property":"og:description","content":"本质：私密仓库的内容推送到公开仓库 不想直接公开源代码，可以使用的 私有仓库 存放源代码，再推送到公开仓库 1. 生成部署用的 SSH KEY 见 2. 在控制台公开仓库部署KEY2. 在控制台公开仓库部署KEY image-20241115213347331image-20241115213347331 注意勾选Allow write access，..."}],["meta",{"property":"og:type","content":"article"}],["meta",{"property":"og:locale","content":"zh-CN"}],["meta",{"property":"og:updated_time","content":"2026-12-05T19:18:19.000Z"}],["meta",{"property":"article:tag","content":"半原创"}],["meta",{"property":"article:modified_time","content":"2026-12-05T19:18:19.000Z"}],["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"Article\\",\\"headline\\":\\"网站内容加密\\",\\"image\\":[\\"\\"],\\"dateModified\\":\\"2026-12-05T19:18:19.000Z\\",\\"author\\":[]}"]]},"headers":[{"level":2,"title":"本质：私密仓库的内容推送到公开仓库","slug":"本质-私密仓库的内容推送到公开仓库","link":"#本质-私密仓库的内容推送到公开仓库","children":[]},{"level":2,"title":"1. 生成部署用的 SSH KEY","slug":"_1-生成部署用的-ssh-key","link":"#_1-生成部署用的-ssh-key","children":[{"level":3,"title":"2. 在控制台公开仓库部署KEY2. 在控制台公开仓库部署KEY","slug":"_2-在控制台公开仓库部署key2-在控制台公开仓库部署key","link":"#_2-在控制台公开仓库部署key2-在控制台公开仓库部署key","children":[]},{"level":3,"title":"3. 新建一个私密仓库","slug":"_3-新建一个私密仓库","link":"#_3-新建一个私密仓库","children":[]},{"level":3,"title":"4. 更改deploy_to_blog.yml文件","slug":"_4-更改deploy-to-blog-yml文件","link":"#_4-更改deploy-to-blog-yml文件","children":[{"level":4,"title":"对应的推送代码的参考","slug":"对应的推送代码的参考","link":"#对应的推送代码的参考","children":[]}]}]}],"git":{"createdTime":1796498299000,"updatedTime":1796498299000,"contributors":[{"name":"Heijingmei","email":"bh.heijingmei@gmail.com","commits":1}]},"readingTime":{"minutes":1.33,"words":398},"filePathRelative":"zh/Lilya/program/note2.md","localizedDate":"2026年12月5日","excerpt":"<h2>本质：私密仓库的内容推送到公开仓库</h2>\\n<p>不想直接公开源代码，可以使用的 <strong><u>私有仓库</u></strong> 存放源代码，再推送到公开仓库</p>\\n<h2>1. 生成部署用的 <code>SSH KEY</code></h2>\\n<p>见 <a href=\\"/zh/Lilya/program/note1/#%E6%96%B9%E6%B3%95%E4%BA%8C%EF%BC%9A%E7%94%9F%E6%88%90%60id_rsa_xx%60%E5%92%8C%60id_rsa_xx.pub%60\\" target=\\"_blank\\">创建本地密钥生成<code>id_rsa_xx</code>和<code>id_rsa_xx.pub</code></a></p>","autoDesc":true}');export{Y as comp,K as data};
