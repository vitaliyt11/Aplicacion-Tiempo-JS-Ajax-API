/* 
*   Autor Vitaliy Tserkovnyuk Velichko
*   Tarea DWEC06 Programación AJAX en Javascript
*/
/*
*   Función que detecta carga de pantalla para cargar el script
*/
$(document).ready(function () {
    //Clave de la API de Tomorrow.io
    const KEYTOMORROW = "EEegVDE64b0TDiatk2cChQLF9naA294z";
    //Variables globales auxiliares para guardar datos de la consulta
    let listaCiudades = [];
    let codigoPaisConsultaTiempo = "";
    let nombreCiudadConsultaTiempo = "";
    let consultaPrevisionActual = [];
    let weatherData = null;

    //Llamamos al JSON con los códigos de clima para mostrar el icono correspondiente
    $.getJSON("./assets/json/weatherCode.json", function (data) {
        weatherData = data;
        console.log("Archivo de climas cargado con éxito");
    }).fail(function (jqxhr, textStatus, error) {
        console.error("Error al cargar JSON: " + textStatus + ", " + error);
        console.error("No se pudo cargar el archivo weatherCode.json. Revisa que el nombre sea correcto o si tienes problemas de CORS al abrir el HTML directamente.");
    });
    //Función para buscar la localización introducida por el usuario y mostrar resultados
    $("#btnBuscarLocalizacion").click(function () {
        let localidad = $("#localizacion").val();
        let $contenedorLista = $("#listaLocalizaciones");
        //Limpiamos la lista anterior y ponemos el loader
        $contenedorLista.empty().append('<img src="./assets/gif/ajax-loader.gif">');
        if (localidad != "") {
            fetch("http://geodb-free-service.wirefreethought.com/v1/geo/places?limit=5&offset=0&types=CITY&namePrefix=" + localidad + "&languageCode=es")
                .then((result) => {
                    return result.json();
                })
                .then((datos_devueltos) => {
                    listaCiudades = datos_devueltos.data.slice();
                    if (listaCiudades.length == 0) {
                        $contenedorLista.append("<p>No se han encontrado resultados.</p>")
                    } else {
                        //Creamos la lista UL principal
                        let $ul = $("<ul>", { "id": "listaLocalizacionesMostrar" });
                        //Recorremos y creamos los LI
                        listaCiudades.forEach(ciudad => {
                            $("<li>", {
                                "text": ciudad.name,
                                "class": "ciudadElegida",
                                "id": ciudad.id
                            }).appendTo($ul);
                        });
                        $contenedorLista.append($ul);
                    }
                })
                .catch(console.warn)
                .finally(() => {
                    // Quitamos el loader tanto si sale bien como si sale mal
                    $("#listaLocalizaciones img").attr("src", "");
                });
        } else {
        };
    });
    //Función para mostrar la información de la ciudad seleccionada y guardar datos para consultas posteriores
    $("#listaLocalizaciones").on("click", ".ciudadElegida", function () {
        let idCiudadClicada = $(this).attr("id");
        for (let i = 0; i < listaCiudades.length; i++) {
            if (listaCiudades[i].id == idCiudadClicada) {
                $("#paisLocalizacion").text("País: " + listaCiudades[i].country);
                $("#regionLocalizacion").text("Región: " + listaCiudades[i].region);
                $("#poblacionLocalizacion").text("Población: " + listaCiudades[i].population);
                codigoPaisConsultaTiempo = listaCiudades[i].countryCode;
                nombreCiudadConsultaTiempo = listaCiudades[i].name;
            }
        };
    });
    //Función para mostrar la previsión actual del tiempo de la ciudad seleccionada
    $("#btnTiempoActual").click(function () {    
        //Comprobamos que tiene una ciudad de la lista anterior seleccionada
        if (nombreCiudadConsultaTiempo !== "") {
            //Realizamos la consulta a la API de Tomorrow.io usando JQuery
            $.ajax({
                url: "https://api.tomorrow.io/v4/weather/realtime?location=" + nombreCiudadConsultaTiempo + "%20" + codigoPaisConsultaTiempo + "&apikey=" + KEYTOMORROW,
                type: "GET",
                dataType: "json",
                success: function (response) {
                    //La respuesta de la API se encuentra en el parámetro "response"
                    consultaPrevisionActual = response.data.values;
                    console.log(consultaPrevisionActual);

                    // Limpiamos resultados de consultas anteriores para no acumular filas
                    $("#tablaParaIntroducirInformacion").find(".filaResultado").remove();

                    //Creamos la tabla tr principal
                    let $tr = $("<tr>", { "class": "filaResultado" });
                    //Creamos los td
                    $("<td>", {
                        "text": consultaPrevisionActual.temperature + "°C"
                    }).appendTo($tr);
                    $("<td>", {
                        "id": "iconoTiempo"
                    }).appendTo($tr);
                    if (consultaPrevisionActual.rainIntensity == 0) {
                        $("<td>", {
                            "text": "No llueve"
                        }).appendTo($tr);
                    } else {
                        $("<td>", {
                            "text": "Llueve con una intensidad de " + consultaPrevisionActual.rainIntensity
                        }).appendTo($tr);
                    }

                    $("<td>", {
                        "text": consultaPrevisionActual.humidity + "%"
                    }).appendTo($tr);

                    $("#tablaParaIntroducirInformacion").append($tr);
                    //Obtenemos la URL del icono para colocarla en la tabla
                    let urlIconoTiempo = mostrarIconoClima(consultaPrevisionActual.weatherCode);
                    console.log(urlIconoTiempo);
                    $("<img>", {
                        src: urlIconoTiempo.imagen
                    }).appendTo("#iconoTiempo");
                    //Activamos la visualización de la tabla
                    $("#tablaParaIntroducirInformacion").css("display", "table");
                },
                error: function (xhr, status, error) {
                    //En caso de error, se muestra un mensaje en la consola
                    console.log("Error: " + error);
                },
            });
        } else {
            console.log("Ciudad no seleccionada");
        }

    });

    $("#btnPrevisionTiempo").click(function () {
        // Comprobamos que tiene una ciudad de la lista anterior seleccionada
        if (nombreCiudadConsultaTiempo !== "") {
            //Realizamos la consulta a la API de Tomorrow.io usando Axios
            axios.get("https://api.tomorrow.io/v4/weather/forecast?location=" + nombreCiudadConsultaTiempo + "%20" + codigoPaisConsultaTiempo + "&apikey=" + KEYTOMORROW)
                .then(function (response) {
                    //console.log("Previsión obtenida:", response.data);
                    //Usamos la previsión por horas para obtener día y hora exactas
                    let previsiones = response.data.timelines.hourly;

                    if (previsiones && previsiones.length > 0) {
                        let primeraPrevision = previsiones[0];
                        let ultimaPrevision = previsiones[previsiones.length - 1];

                        // Limpiamos previsiones de consultas anteriores
                        $("#tablaParaIntroducirPrevision tbody").find(".filaPrevision").remove();

                        // Función auxiliar para formatear e insertar los datos en la tabla
                        function agregarFilaPrevision(prevision, etiqueta) {
                            let fecha = new Date(prevision.time);
                            // Formateamos el día y la hora
                            let diaHora = fecha.toLocaleDateString() + " " + fecha.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                            let temp = prevision.values.temperature;
                            let llueve = prevision.values.rainIntensity > 0 ? "Sí llueve" : "No llueve";
                            
                            // Obtenemos la URL del icono
                            let urlIcono = mostrarIconoClima(prevision.values.weatherCode);
                            // Creamos la fila de la tabla con los datos formateados
                            let $tr = $("<tr>", { "class": "filaPrevision" });
                            $("<td>", { "text": etiqueta + " (" + diaHora + ")" }).appendTo($tr);
                            $("<td>", { "text": temp + "°C" }).appendTo($tr);
                            let $tdIcono = $("<td>").appendTo($tr);
                            $("<img>", { src: urlIcono.imagen, alt: "Icono clima" }).appendTo($tdIcono);
                            $("<td>", { "text": llueve }).appendTo($tr);
                            $("#tablaParaIntroducirPrevision tbody").append($tr);
                        }
                        //Agregamos la primera y última previsión a la tabla
                        agregarFilaPrevision(primeraPrevision, "Primera previsión");
                        agregarFilaPrevision(ultimaPrevision, "Última previsión");

                        // Activamos la visualización de la tabla
                        $("#tablaParaIntroducirPrevision").css("display", "table");
                    }
                })
                .catch(function (error) {
                    console.error("Error al obtener la previsión:", error);
                });
        } else {
            console.log("Ciudad no seleccionada para la previsión.");
        }
    });

    //Función para obtener la URL del logo que muestra el icono del tiempo
    function mostrarIconoClima(weatherCode, esDia = true) {
        //Creamos el código de 5 dígitos (el que usa el JSON y las imágenes)
        const codigoIdentificador = weatherCode.toString() + (esDia ? "0" : "1");

        //Obtenemos el texto descriptivo de tu JSON
        const listaBuscada = esDia ? weatherData.weatherCodeDay : weatherData.weatherCodeNight;
        const descripcionTexto = listaBuscada[codigoIdentificador];

        //Generamos la URL de la imagen
        const descripcionUrl = transformarParaUrl(descripcionTexto);
        const urlImagen = `https://raw.githubusercontent.com/Tomorrow-IO-API/tomorrow-weather-codes/master/V2_icons/large/png/${codigoIdentificador}_${descripcionUrl}_large.png`;

        return {
            imagen: urlImagen
        };
    }

    // Función auxiliar para limpiar el texto del JSON y que coincida con el nombre del archivo
    function transformarParaUrl(texto) {
        return texto
            .split(',')[0]
            .toLowerCase()
            .replace(/\s+/g, '_');
    }
});