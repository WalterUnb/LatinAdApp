Buen dia, para poder correr este proyecto de manera local se utilizo nginx que es un servidor web con un consumo de recursos minimo, una vez instalado seguiremos estos pasos:
- Dentro de la carpeta de nginx se nos creara automaticamente una serie de carpetas, hay una llamada especificamente html, es necesario guardar la carpeta del proyecto dentro de esa carpeta
- Una vez que tengamos el proyecto de esa carpeta nos iremos a otra carpeta llamada conf, dentro encontraremos el archivo nginx.conf el cual debemos modificar mediante el bloc de notas o cualquier editor de texto
- En la parte donde aparecen las location colocaremos
        location /latinAd {
            root   C:/Tools/nginx-1.26.2/html;
            index  index.html index.htm;
        }
  - El root depende de la direccion en donde tengan las carpetas
  - Una vez modificado el archivo nginx.conf procederemos a ejecutar el archivo nginx.exe el cual dara inicio al servidor web, con el que podremos ver el proyecto >>> http://localhost/latinAd/
  NOTA: Si se modifica el archivo nginx.conf es necesario cerrar el proceso del ngnix.exe y volverlo a correr para poder verificar los cambios

Para poder correr el API se requiere descargar el archivo ZIP y extraer la carpeta, dentro del simpolo del sistema nos ubicaremos mediante cd justo en donde se encuentra la API y ejecutaremos, npm install y
npm run dev, dentro del mismo simbolo del sistema nos indicara que el Mock esta corriendo y podremos hacer uso de los servicios que nos proporciona.

Decisiones de arquitectura: Se utilizo AngularJS para realizar todo el proyecto junto con bootstrap para tener el responsive y varias funciones dentro del proyecto. Se colocaron todos los controladores dentro de la 
carpeta llamada controllers y todos los archivos de las vistas estan dentro de la carpeta llamada views, el consumo del api se establecio la URL dentro de index.js de manera global y todos los metodos bien sean get,
post, delete y path estan dentro del archivo app.callservice.js desde ahi se manejan todas las llamadas a los endpoints, esta estructura se establecio para tener un mejor orden dentro del proyecto.

Decisiones de UX: En este caso priorize el buen funcionamiento de todas las tareas que se asignaron, tanto como el manejo de errores como un poco el diseño de la misma para que fuera amigable para el usuario.

Qué harías distinto con más tiempo: Con mucho mas tiempo mejoraria mucho mas el diseño y el responsive para que se ajuste a la perfeccion y tambien a la tabla le haria un paginado para que se vea un poco mas ordenado
en caso de que hayan muchisimos datos que mostrar.

Qué parte fue más desafiante y cómo la resolviste: Bueno mas que desafiante siempre nos toma tiempo realizar un diseño perfecto y que estemos agustos con el para que todo usuario entienda el camino para poder ejecutar
bien todas las funciones que se nos pide en los distintos proyectos por eso a la hora de ser contra reloj se le puede dar prioridad al buen funcionamiento y el manejo de errores del proyecto.

Parte 1 — Autenticación

¿Dónde guardás el token y por qué?
El token lo guardo en el localStorage porque es necesario tenerlo en ese espacio una vez se haga el login para poder consumir los otros servicios que nos lo piden.

¿Cómo evitás repetir lógica del token en cada llamada (p. ej. interceptor, wrapper de `fetch`/`axios`, configuración de `$http`)?

Lo que hice fue colocar un interceptor global para que todas las peticiones $http agreguen el token solo si existe, esto se agrego en el archivo llamado app.module.js

Parte 2 — Lista de contenidos

¿Dónde vive el estado de los filtros? ¿Por qué?
Cuando se quiera buscar con los filtros, se guardaron en localStorage para que si se refresca la pagina los si hay algun filtro que ya se habia colocado, este busca dentro del localStorage y si existe lo vuelva
a colocar y asi no se pierden los filtros al momento de recargar la pagina.

¿Cómo manejás estado de carga y errores?
Estos casos se manejan mediante los .catch dependiendo de cada llamada que se realiza en el .then si el servicio no responde como deberia o si existe algun error automaticamente este cae en el .catch y dentro de este
se puede manejar los errores mucho mas facil

¿Cómo estructurás los componentes?
La estructura de un componente siempre empieza con todas los manejadores que se van a utilizar bien sea llamadas a servicio o incluso con el $scope, luego de eso se inicializan todas las variables vacias y alguna que 
otra lista que se requiera usar y luego todas las funciones que nos ayudaran a bien sea llamar el servicio, impedir que se escriban letras en donde solo van numeros, limpiar los campos, etc.

Parte 2 — Agregar contenido

¿Validación en tiempo real o al enviar? ¿Por qué?
Las validaciones siempre se realizan en tiempo real y al enviar, esto nos evita cualquier inconveniente con cualquier dato erroneo, incluso despues el backend deberia validar los datos antes de procesarlos.

¿Cómo manejás feedback de éxito y error?
Siempre el front debe ser el primer QA de su codigo por eso es necesario probar absolutamente todos los casos antes de subir los cambios y asegurarse de que todo funcione bien, para que cuando le llegue al QA este
tenga mucho menos trabajo y el codigo tenga los minimos errores posibles.

Bonus
En la parte del bonus agregue la "Persistencia de filtros" para que cuando se refresque la pagina no se borren sino que se mantengan, y la "Nueva funcionalidad" que le agregue fue la de eliminar contenidos dependiendo
su id y no hace falta recargar la pagina para que se actualicen los datos.

