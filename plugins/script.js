$(document).ready(function() {

    // fecha o player natalino
    $("#fechar").click(function() {

        document.getElementById("musica").pause();

        $(".player").fadeOut(300);

    });

    // mstra a descricao quando o mouse entra na fita
    $(".fita, .faixa_guts").mouseenter(function() {

        $(this).find(".descricao_faixa").stop(true, true).fadeIn(200);

    });

    // esconde a descricao quando o mouse sai da fita
    $(".fita, .faixa_guts").mouseleave(function() {

        $(this).find(".descricao_faixa").stop(true, true).fadeOut(200);

    });

    //revela e esconde as faixas do deluxe

    $("#botao_spilled").click(function() {

     $("#faixas_spilled").stop(true, true).slideToggle(400);

    $(this).attr("aria-expanded",
        $(this).attr("aria-expanded") !== "true");

    });
    //pesquisei sobre o efeito de rolar os clipes no js
    $("#filme_proximo").click(function() {

    $(".carrossel_guts").stop(true, true).animate({
        scrollLeft: "+=" + ($(".carrossel_guts").width() + 20)
    }, 500);

    });
    //botao de voltar
    $("#filme_anterior").click(function() {

    $(".carrossel_guts").stop(true, true).animate({
        scrollLeft: "-=" + ($(".carrossel_guts").width() + 20)
    }, 500);

    });
    // abre e fecha as cartas

    $(".abrir_carta").click(function(){

    // identifica o botao e o conteudo da carta clicada
    let botao = $(this);
    let conteudo = botao.next();

    // ve se a carta ja esta aberta
    let aberta = botao.attr("aria-expanded") === "true";

    // fecha as outras cartas
    $(".conteudo_carta").not(conteudo).stop(true, true).slideUp(400);

    // volta os outros coracoes ao normal
    $(".abrir_carta").not(botao).find(".icone_carta").text("♡");
    $(".abrir_carta").not(botao).attr("aria-expanded", "false");

    // abre ou fecha a carta clicada
    conteudo.stop(true, true).slideToggle(400);

    // muda o coracao de acordo com o estado da carta
    if (aberta) {
        botao.find(".icone_carta").text("♡");
    } else {
        botao.find(".icone_carta").text("♥");
    }

    // atualiza a informacao de que a carta esta aberta ou fechada
    botao.attr("aria-expanded", !aberta);

    });
    // transicao de cores desenvolvida com auxilio de ia
    // funcionalidade baseada na rolagem e nas variaveis do css
if ($(".tema_pretty_sad").length && $("#purple").length) {

    function atualizarCores() {

        // pega a posicao atual da rolagem
        let rolagem = $(window).scrollTop();

        // pega a altura da tela
        let tela = $(window).height();

        // descobre onde purple comeca
        let inicio = $("#purple").offset().top;

        // pega a altura da secao purple
        let altura = $("#purple").outerHeight();

        // calcula o progresso da transicao
        let progresso = (rolagem + tela / 2 - inicio) / altura;

        // impede que o progresso passe dos limites
        progresso = Math.max(0, Math.min(1, progresso));

        // mistura as cores aos poucos
        function misturar(rosa, roxo, azul) {

            if (progresso <= 0.5) {

                let porcentagem = progresso * 200;

                return `color-mix(in srgb, var(${rosa}),
                    var(${roxo}) ${porcentagem}%)`;

            } else {

                let porcentagem = (progresso - 0.5) * 200;

                return `color-mix(in srgb, var(${roxo}),
                    var(${azul}) ${porcentagem}%)`;

            }
        }

        // muda as variaveis de cores do css
        $(".tema_pretty_sad").css({

            "--fundo": misturar(
                "--rosa", "--lilas", "--azul"
            ),

            "--fundo_header": misturar(
                "--rosa_claro", "--lilas", "--perola"
            ),

            "--texto": misturar(
                "--vinho", "--violeta", "--grafite"
            ),

            "--destaque": misturar(
                "--cereja", "--violeta", "--azul_escuro"
            ),

            "--borda": misturar(
                "--rosa_antigo", "--lilas", "--azul_antigo"
            )

        });
    }

    // atualiza as cores quando a pessoa rola a pagina
    $(window).on("scroll resize", atualizarCores);

    // confere as cores assim que a pagina abre
    atualizarCores();
}
});    
