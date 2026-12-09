import { clearDeepObjectRequests, deepObjectRequests, stubDeepObject } from './styles/deep-object.stubs';
import { clearFormArrayNoExplodeRequests, formArrayNoExplodeRequests, stubFormArrayNoExplode } from './styles/form-array-no-explode.stubs';
import { clearFormArrayRequests, formArrayRequests, stubFormArray } from './styles/form-array.stubs';
import { clearFormObjectRequests, formObjectRequests, stubFormObject } from './styles/form-object.stubs';
import { clearLabelPathRequests, labelPathRequests, stubLabelPath } from './styles/label-path.stubs';
import { clearMatrixPathRequests, matrixPathRequests, stubMatrixPath } from './styles/matrix-path.stubs';
import { clearPipeDelimitedRequests, pipeDelimitedRequests, stubPipeDelimited } from './styles/pipe-delimited.stubs';
import { clearSimpleHeaderRequests, simpleHeaderRequests, stubSimpleHeader } from './styles/simple-header.stubs';
import { clearSimplePathRequests, simplePathRequests, stubSimplePath } from './styles/simple-path.stubs';
import { clearSpaceDelimitedRequests, spaceDelimitedRequests, stubSpaceDelimited } from './styles/space-delimited.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubFormArray`) with an `EasyNetworkStubWrapper`.
 */
export class StylesStubs extends EasyNetworkStubBase {
  public get formArrayRequests(): ReturnType<typeof formArrayRequests> {
    return formArrayRequests(this.stubWrapper);
  }
  public get formArrayNoExplodeRequests(): ReturnType<typeof formArrayNoExplodeRequests> {
    return formArrayNoExplodeRequests(this.stubWrapper);
  }
  public get formObjectRequests(): ReturnType<typeof formObjectRequests> {
    return formObjectRequests(this.stubWrapper);
  }
  public get spaceDelimitedRequests(): ReturnType<typeof spaceDelimitedRequests> {
    return spaceDelimitedRequests(this.stubWrapper);
  }
  public get pipeDelimitedRequests(): ReturnType<typeof pipeDelimitedRequests> {
    return pipeDelimitedRequests(this.stubWrapper);
  }
  public get deepObjectRequests(): ReturnType<typeof deepObjectRequests> {
    return deepObjectRequests(this.stubWrapper);
  }
  public get simplePathRequests(): ReturnType<typeof simplePathRequests> {
    return simplePathRequests(this.stubWrapper);
  }
  public get labelPathRequests(): ReturnType<typeof labelPathRequests> {
    return labelPathRequests(this.stubWrapper);
  }
  public get matrixPathRequests(): ReturnType<typeof matrixPathRequests> {
    return matrixPathRequests(this.stubWrapper);
  }
  public get simpleHeaderRequests(): ReturnType<typeof simpleHeaderRequests> {
    return simpleHeaderRequests(this.stubWrapper);
  }

  public stubFormArray(response: Parameters<typeof stubFormArray>[1]): this {
    stubFormArray(this.stubWrapper, response);
    return this;
  }

  public stubFormArrayNoExplode(response: Parameters<typeof stubFormArrayNoExplode>[1]): this {
    stubFormArrayNoExplode(this.stubWrapper, response);
    return this;
  }

  public stubFormObject(response: Parameters<typeof stubFormObject>[1]): this {
    stubFormObject(this.stubWrapper, response);
    return this;
  }

  public stubSpaceDelimited(response: Parameters<typeof stubSpaceDelimited>[1]): this {
    stubSpaceDelimited(this.stubWrapper, response);
    return this;
  }

  public stubPipeDelimited(response: Parameters<typeof stubPipeDelimited>[1]): this {
    stubPipeDelimited(this.stubWrapper, response);
    return this;
  }

  public stubDeepObject(response: Parameters<typeof stubDeepObject>[1]): this {
    stubDeepObject(this.stubWrapper, response);
    return this;
  }

  public stubSimplePath(response: Parameters<typeof stubSimplePath>[1]): this {
    stubSimplePath(this.stubWrapper, response);
    return this;
  }

  public stubLabelPath(response: Parameters<typeof stubLabelPath>[1]): this {
    stubLabelPath(this.stubWrapper, response);
    return this;
  }

  public stubMatrixPath(response: Parameters<typeof stubMatrixPath>[1]): this {
    stubMatrixPath(this.stubWrapper, response);
    return this;
  }

  public stubSimpleHeader(response: Parameters<typeof stubSimpleHeader>[1]): this {
    stubSimpleHeader(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearFormArrayRequests(this.stubWrapper);
    clearFormArrayNoExplodeRequests(this.stubWrapper);
    clearFormObjectRequests(this.stubWrapper);
    clearSpaceDelimitedRequests(this.stubWrapper);
    clearPipeDelimitedRequests(this.stubWrapper);
    clearDeepObjectRequests(this.stubWrapper);
    clearSimplePathRequests(this.stubWrapper);
    clearLabelPathRequests(this.stubWrapper);
    clearMatrixPathRequests(this.stubWrapper);
    clearSimpleHeaderRequests(this.stubWrapper);
    super.reset();
  }
}
