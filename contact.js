(function(){var f=document.getElementById('f');if(!f)return;
var q=location.search.match(/[?&]objet=(stage|formation)/);
if(q){f.o.value=q[1]==='stage'?'Demande de stage':'Demande de formation'}
f.addEventListener('submit',function(e){e.preventDefault();var k=(e.submitter&&e.submitter.value)||'envoyer';
var o=f.o.value.trim(),p={devis:'Demande de devis',formation:'Demande de formation'}[k];
var subj=p?(o?p+' – '+o:p):(o||'Demande de contact');
var body=f.msg.value+'\n\n— '+f.n.value+(f.e.value?'\n'+f.e.value:'')+'\n'+f.m.value+(f.t.value?'\n'+f.t.value:'');
location.href='mailto:contact@vitasource-dz.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body)});})();
