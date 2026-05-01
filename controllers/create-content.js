angular.module('latinAdApp')
.controller('CreateContentController', ['$scope', 'Create', '$window', '$location',  function($scope, Create, $window, $location){
    var data = this;
    $scope.items = [];
    $scope.types = [{value:'image', to_show:'Imagen'}, {value:'video', to_show:'Video'}];
    $scope.categorys = [{value:1, to_show:'Retail'}, {value:2, to_show:'Entretenimiento'}, {value:3, to_show:'Gastronomia'}, {value:4, to_show:'Servicios'}];
    $scope.folders = [{value:1, to_show:'2024'}, {value:2, to_show:'2025'}, {value:3, to_show:'Verano'}, {value:4, to_show:'Otono'}, {value:5, to_show:'Eventos'},
                      {value:6, to_show:'Retail'}, {value:7, to_show:'Bebidas'}, {value:8, to_show:'Finanzas'}, {value:9, to_show:'Deportes'}, {value:10, to_show:'Conciertos'}, 
                      {value:11, to_show:'Tecnologia'}, {value:12, to_show:'Promos'}, {value:13, to_show:'Institucional'}, {value:14, to_show:'Pantallas LED'}];
    $scope.type = '';
    $scope.name = '';
    $scope.folder_id = '';
    $scope.category_id = '';
    $scope.query = '';
    $scope.mostrar = false;
    $scope.url = '';
    $scope.has_audio = '';
    $scope.error = '';
    $scope.success = '';

    $scope.create = function(){
        $scope.json = {}
        if($scope.name == null || $scope.name == '' || $scope.name == undefined){
            $scope.error= 'El campo nombre es requerido';
            $('#modalAdvertencia').modal('show');
            return;
        }else{
            $scope.json.name = $scope.name;
        }
        if($scope.type == null || $scope.type == '' || $scope.type == undefined){
            $scope.error= 'El campo tipo es requerido';
            $('#modalAdvertencia').modal('show');
            return;
        }else{
            $scope.json.type = $scope.type;
        }
        if($scope.url == null || $scope.url == '' || $scope.url == undefined){
            $scope.error= 'El campo url es requerido';
            $('#modalAdvertencia').modal('show');
            return;
        }else{
            $scope.json.url = $scope.url;
        }
        if($scope.category_id){
            $scope.json.category_id = $scope.category_id;
        }
        if($scope.folder_id){
            $scope.json.folder_id = $scope.folder_id;
        }
        if($scope.has_audio){
            $scope.json.has_audio = $scope.has_audio;
        }
        Create.createData($scope.json)
        .then(function(response){
            if(response.status==201){
                $scope.success = 'Creación exitosa';
                $('#modalSuccess').modal('show');
                return;
            }else{
                $scope.error= 'Error en la creación';
                $('#modalAdvertencia').modal('show');
                return;
            }
        })
        .catch(function(error){
            $scope.error= error.data.message;
            $('#modalAdvertencia').modal('show');
            return;
        });
    }

    $scope.clean = function(){
        $scope.type = '';
        $scope.name = '';
        $scope.folder_id = '';
        $scope.category_id = '';
        $scope.query = '';
        $scope.mostrar = false;
        $scope.url = '';
        $scope.error = '';
        $scope.success = '';
    }

    $scope.soloNumeros = function(evt){
        var regEx = /^[0-9]+$/;
        if (!regEx.test(evt.key) && evt.key !== 'Backspace' && evt.key !== 'Tab') {
            evt.preventDefault();
            return false;  
        }
        return true;
    }

    $scope.back = function(){
        $location.path('/home');
    }

    $scope.selectType = function(){
        if($scope.type=='video'){
            $scope.mostrar = true;
        }else{
            $scope.mostrar = false;
        }
    }

}]);