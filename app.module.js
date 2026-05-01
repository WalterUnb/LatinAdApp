angular.module('latinAdApp', ['ngRoute'])
.constant('API_BASE', base);

angular.module('latinAdApp')
.run(['$rootScope', '$location', '$window', function($rootScope, $location, $window) {
    $rootScope.$on('$routeChangeStart', function(event, next, current) {
        var publicRoutes = ['/login'];
      
        var token = $window.localStorage.getItem('token');
        if (publicRoutes.indexOf($location.path()) === -1 && !token) {
            event.preventDefault();
            $location.path('/login');
        }
    });
}]);

angular.module('latinAdApp')
.factory('AuthInterceptor', ['$window', function($window) {
    return {
        request: function(config) {
            const token = $window.localStorage.getItem('token');
            if (token) {
                config.headers['Authorization'] = 'Bearer ' + token;
            }
            return config;
        }
    };
}]);

angular.module('latinAdApp')
.config(['$httpProvider', function($httpProvider) {
    $httpProvider.interceptors.push('AuthInterceptor');
}]);