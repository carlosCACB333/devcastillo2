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

export type SearchCertificationsQueryVariables = Exact<{
  search: string;
  first: number;
  skip: number;
  stage: Stage;
}>;


export type SearchCertificationsQuery = { certificationsConnection: { edges: Array<{ cursor: string, node: { id: string, name: string, picture: { url: string } } }>, pageInfo: { hasNextPage: boolean, hasPreviousPage: boolean, startCursor: string | null, endCursor: string | null, pageSize: number | null }, aggregate: { count: number } } };

export type ProjectFieldsFragment = { id: string, slug: string, title: string, abstract: string, gitHub: string | null, webSide: string | null, pictures: Array<{ id: string, url: string, width: number | null, height: number | null }>, skills: Array<{ id: string, name: string, icon: string | null }> };

export type SearchProjectsQueryVariables = Exact<{
  search: string;
  first: number;
  skip: number;
  stage: Stage;
}>;


export type SearchProjectsQuery = { projectsConnection: { edges: Array<{ node: { id: string, slug: string, title: string, abstract: string, gitHub: string | null, webSide: string | null, pictures: Array<{ id: string, url: string, width: number | null, height: number | null }>, skills: Array<{ id: string, name: string, icon: string | null }> } }>, pageInfo: { hasNextPage: boolean, hasPreviousPage: boolean, pageSize: number | null }, aggregate: { count: number } } };

export const ProjectFieldsFragmentDoc = gql`
    fragment ProjectFields on Project {
  id
  slug
  title
  abstract
  gitHub
  webSide
  pictures {
    id
    url
    width
    height
  }
  skills {
    id
    name
    icon
  }
}
    `;
export const SearchCertificationsDocument = gql`
    query searchCertifications($search: String!, $first: Int!, $skip: Int!, $stage: Stage!) {
  certificationsConnection(
    orderBy: priority_DESC
    first: $first
    skip: $skip
    stage: $stage
    where: {name_contains: $search}
  ) {
    edges {
      node {
        id
        name
        picture {
          url
        }
      }
      cursor
    }
    pageInfo {
      hasNextPage
      hasPreviousPage
      startCursor
      endCursor
      pageSize
    }
    aggregate {
      count
    }
  }
}
    `;
export const SearchProjectsDocument = gql`
    query searchProjects($search: String!, $first: Int!, $skip: Int!, $stage: Stage!) {
  projectsConnection(
    where: {OR: [{title_contains: $search}, {abstract_contains: $search}, {detail_contains: $search}]}
    orderBy: publishedAt_DESC
    first: $first
    skip: $skip
    stage: $stage
  ) {
    edges {
      node {
        ...ProjectFields
      }
    }
    pageInfo {
      hasNextPage
      hasPreviousPage
      pageSize
    }
    aggregate {
      count
    }
  }
}
    ${ProjectFieldsFragmentDoc}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    searchCertifications(variables: SearchCertificationsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SearchCertificationsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<SearchCertificationsQuery>({ document: SearchCertificationsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'searchCertifications', 'query', variables);
    },
    searchProjects(variables: SearchProjectsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SearchProjectsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<SearchProjectsQuery>({ document: SearchProjectsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'searchProjects', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;