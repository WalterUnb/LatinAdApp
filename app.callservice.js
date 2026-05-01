angular.module('latinAdApp')
.service('ApiService', ['$http', 'API_BASE', function($http, API_BASE) {
    
    this.get = function(endpoint, params = {}) {
        return $http.get(API_BASE + endpoint, { params: params });
    };

    this.post = function(endpoint, data = {}) {
        return $http.post(API_BASE + endpoint, data);
    };

    this.delete = function(endpoint, params = {}) {
        return $http.delete(API_BASE + endpoint, { params: params });
    };

    this.path = function(endpoint, params = {}){
        return $http.path(API_BASE + endpoint, {params: params})
    };
}]);

angular.module('latinAdApp')
.service('AuthService', ['$http', 'API_BASE', function($http, API_BASE){
    this.login = function(username, password){
        return $http.post(API_BASE + 'auth/login', {
            username: username,
            password: password
        });
    };
}]);

angular.module('latinAdApp')
.service('ApiService', ['$http', 'API_BASE', function($http, API_BASE) {
    this.getMockData = function() {
        return $http.get(API_BASE + 'api/mock-data');
    };
}]);

angular.module('latinAdApp')
.service('Service', ['$http', 'API_BASE', function($http, API_BASE){
    this.getDataFilters = function(query) {
        return $http.get(API_BASE + 'api/contents' + query);
    };
}]);

angular.module('latinAdApp')
.service('Create', ['$http', 'API_BASE', function($http, API_BASE){
    this.createData = function(json){
        return $http.post(API_BASE + 'api/contents', {
            name: json.name,
            type: json.type,
            url: json.url,
            category_id: json.category_id,
            folder_id: json.folder_id,
            has_audio: json.has_audio,
        });
    };
}]);

angular.module('latinAdApp')
.service('DeleteService', ['$http', 'API_BASE', function($http, API_BASE){
    this.deleteData = function(query){
        return $http.delete(API_BASE + 'api/contents/' + query);
    };
}])