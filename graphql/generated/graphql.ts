import { GraphQLClient, type RequestOptions } from 'graphql-request';
import gql from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** Stage system enumeration */
export enum Stage {
  /** The Draft is the default stage for all your content. */
  Draft = 'DRAFT',
  /** The Published stage is where you can publish your content to. */
  Published = 'PUBLISHED'
}

export type ListCertificationsQueryVariables = Exact<{
  first: number;
  skip: number;
  stage: Stage;
}>;


export type ListCertificationsQuery = { certificationsConnection: { edges: Array<{ node: { id: string, name: string, picture: { url: string } } }>, pageInfo: { hasNextPage: boolean } } };

export type ListProjectsQueryVariables = Exact<{
  first: number;
  skip: number;
  stage: Stage;
}>;


export type ListProjectsQuery = { projectsConnection: { edges: Array<{ node: { id: string, title: string, abstract: string, detail: string, gitHub: string | null, webSide: string | null, pictures: Array<{ url: string }>, skills: Array<{ id: string, name: string }> } }>, pageInfo: { hasNextPage: boolean } } };


export const ListCertificationsDocument = gql`
    query listCertifications($first: Int!, $skip: Int!, $stage: Stage!) {
  certificationsConnection(
    orderBy: priority_DESC
    first: $first
    skip: $skip
    stage: $stage
  ) {
    edges {
      node {
        id
        name
        picture {
          url
        }
      }
    }
    pageInfo {
      hasNextPage
    }
  }
}
    `;
export const ListProjectsDocument = gql`
    query listProjects($first: Int!, $skip: Int!, $stage: Stage!) {
  projectsConnection(
    orderBy: publishedAt_DESC
    first: $first
    skip: $skip
    stage: $stage
  ) {
    edges {
      node {
        id
        title
        abstract
        detail
        gitHub
        webSide
        pictures(first: 1) {
          url
        }
        skills {
          id
          name
        }
      }
    }
    pageInfo {
      hasNextPage
    }
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    listCertifications(variables: ListCertificationsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ListCertificationsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ListCertificationsQuery>({ document: ListCertificationsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'listCertifications', 'query', variables);
    },
    listProjects(variables: ListProjectsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ListProjectsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ListProjectsQuery>({ document: ListProjectsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'listProjects', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;