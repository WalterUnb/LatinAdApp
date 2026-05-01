angular.module('latinAdApp')
.controller('HomeController', ['$scope', 'ApiService', 'Service', 'DeleteService', '$window', '$location',  function($scope, ApiService, Service, DeleteService, $window, $location){

    var filterSave = JSON.parse(localStorage.getItem('filtros')) || {};

    $scope.items = [];
    $scope.types = [{value:'image', to_show:'Imagen'}, {value:'video', to_show:'Video'}, {value:'archived', to_show:'Archivado'}];
    $scope.type = filterSave.type || '';
    $scope.name = filterSave.search ||'';
    $scope.folder_id = filterSave.folder_id || '';
    $scope.category_id = filterSave.category_id || '';
    $scope.query = '';
    $scope.id = '';
    
    $scope.goToCreate = function() {
        $location.path('/create-content');
    }

    $scope.search = function(){
        if($scope.type == '' && $scope.name == '' && $scope.folder_id == '' && $scope.category_id == ''){
            ApiService.getMockData().then(function(response){
                const data = response.data;
                const categoryName = {};
                const folderName = {};
                
                data.categories.forEach(cat => {
                    categoryName[cat.id] = cat.name;
                });

                data.folders.forEach(folder => {
                    folderName[folder.id] = folder.name;
                });

                $scope.items = data.contents.map(item => {
                    return {
                        ...item,
                        category_name: categoryName[item.category_id],
                        folder_name: folderName[item.folder_id],
                        date_formatting: $scope.formattingDate(item.created_at)
                    };
                });
            });
        }else{
            const params = {
                type: $scope.type,
                search: $scope.name,
                folder_id: $scope.folder_id,
                category_id: $scope.category_id
            };
            localStorage.setItem('filtros', JSON.stringify(params));
            const cleanParams = new URLSearchParams();
            
            Object.keys(params).forEach(key => {
                const value = params[key];
                if (value !== null && value !== undefined && value !== '') {
                    cleanParams.append(key, value);
                }
            });
            $scope.query = cleanParams.toString();
            Service.getDataFilters('?' + $scope.query).then(function(response){
                $scope.items = response.data.items;
            })
            ApiService.getMockData().then(function(response){
                const data = $scope.items;
                const categoryName = {};
                const folderName = {};
                
                response.data.categories.forEach(cat => {
                    categoryName[cat.id] = cat.name;
                });

                response.data.folders.forEach(folder => {
                    folderName[folder.id] = folder.name;
                });

                $scope.items = data.map(item => {
                    return {
                        ...item,
                        category_name: categoryName[item.category_id],
                        folder_name: folderName[item.folder_id],
                        date_formatting: $scope.formattingDate(item.created_at)
                    };
                });
            });
        }
    };

    $scope.confirmDelete = function(data){
        $scope.id = data;
        $scope.confirm = '¿Desea eliminar el contenido?';
        $('#modalConfirm').modal('show');
    }

    $scope.delete = function(){
        DeleteService.deleteData($scope.id).then(function(response){
            if(response.status==204){
                $scope.success = 'Eliminación exitosa';
                $('#modalSuccess').modal('show');
                $scope.items = $scope.items.filter(function(item) {
                    return item.id !== $scope.id; 
                });
                return;
            }else{
                $scope.error= 'Error eliminando el contenido';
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
        $scope.id = '';
        localStorage.removeItem('filtros');
    }

    $scope.soloNumeros = function(evt){
        var regEx = /^[0-9]+$/;
        if (!regEx.test(evt.key) && evt.key !== 'Backspace' && evt.key !== 'Tab') {
            evt.preventDefault();
            return false;  
        }
        return true;
    }

    $scope.formattingDate = function(date){
        if(date==null || date==undefined || date==""){
		    return null;
        }
        var newDate = new Date(date);
        var dia = newDate.getDate();
        if (dia < 10) {
            dia = "0" + newDate.getDate();
        }
        var mes=newDate.getMonth() + 1;
        if (mes < 10) {
            mes = "0" + mes;
        }
        var anno=newDate.getFullYear()+"";
        var dateFormatting = dia + '-' + mes + '-' +anno;
        return dateFormatting;
    }

}]);