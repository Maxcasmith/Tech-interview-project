import type { Application, Router } from "express";

interface RouteConfig {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    route: string;
    controllerClass: any;
    methodName: string;
}

export const routes:RouteConfig[] = [];

export function get(route:string) {
    return function (target: Object, key: string | symbol, descriptor: PropertyDescriptor) {
        routes.unshift({ method: "GET", route, controllerClass: target.constructor, methodName: key as string })
    }
}

export function post(route:string) {
    return function (target: Object, key: string | symbol, descriptor: PropertyDescriptor) {
        routes.unshift({ method: "POST", route, controllerClass: target.constructor, methodName: key as string })
    }
}

export function registerRoutes(
  app: Application | Router, 
  controllerInstances: Map<any, any>
): Application | Router {
  routes.forEach(({ method, route, controllerClass, methodName }) => {
    const instance = controllerInstances.get(controllerClass);
    
    if (!instance) {
      throw new Error(`No instance found for controller ${controllerClass.name}`);
    }
    
    const boundMethod = instance[methodName].bind(instance);
    
    const routeMethod = method.toLowerCase() as 'get' | 'post' | 'put' | 'delete' | 'patch';
    (app[routeMethod] as Function)(route, boundMethod);
  });
  
  return app;
}

