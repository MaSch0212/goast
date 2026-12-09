import { caseVarietyRequests, clearCaseVarietyRequests, stubCaseVariety } from './paths/case-variety.stubs';
import { clearOverlapLiteralRequests, overlapLiteralRequests, stubOverlapLiteral } from './paths/overlap-literal.stubs';
import { clearOverlapTemplatedRequests, overlapTemplatedRequests, stubOverlapTemplated } from './paths/overlap-templated.stubs';
import { clearParamOnlyPathRequests, paramOnlyPathRequests, stubParamOnlyPath } from './paths/param-only-path.stubs';
import { clearThreeParamsRequests, stubThreeParams, threeParamsRequests } from './paths/three-params.stubs';
import { clearTrailingSlashRequests, stubTrailingSlash, trailingSlashRequests } from './paths/trailing-slash.stubs';
import { clearVeryDeepPathRequests, stubVeryDeepPath, veryDeepPathRequests } from './paths/very-deep-path.stubs';
import { clearWithAtRequests, stubWithAt, withAtRequests } from './paths/with-at.stubs';
import { clearWithColonRequests, stubWithColon, withColonRequests } from './paths/with-colon.stubs';
import { clearWithDashRequests, stubWithDash, withDashRequests } from './paths/with-dash.stubs';
import { clearWithDotRequests, stubWithDot, withDotRequests } from './paths/with-dot.stubs';
import { clearWithTildeRequests, stubWithTilde, withTildeRequests } from './paths/with-tilde.stubs';
import { clearWithUnderscoreRequests, stubWithUnderscore, withUnderscoreRequests } from './paths/with-underscore.stubs';
import { EasyNetworkStubBase } from '../utils/easy-network-stub.utils';

/**
 * @deprecated Use the stub functions instead (e.g. `stubOverlapTemplated`) with an `EasyNetworkStubWrapper`.
 */
export class PathsStubs extends EasyNetworkStubBase {
  public get overlapTemplatedRequests(): ReturnType<typeof overlapTemplatedRequests> {
    return overlapTemplatedRequests(this.stubWrapper);
  }
  public get overlapLiteralRequests(): ReturnType<typeof overlapLiteralRequests> {
    return overlapLiteralRequests(this.stubWrapper);
  }
  public get withDotRequests(): ReturnType<typeof withDotRequests> {
    return withDotRequests(this.stubWrapper);
  }
  public get withDashRequests(): ReturnType<typeof withDashRequests> {
    return withDashRequests(this.stubWrapper);
  }
  public get withUnderscoreRequests(): ReturnType<typeof withUnderscoreRequests> {
    return withUnderscoreRequests(this.stubWrapper);
  }
  public get withTildeRequests(): ReturnType<typeof withTildeRequests> {
    return withTildeRequests(this.stubWrapper);
  }
  public get withColonRequests(): ReturnType<typeof withColonRequests> {
    return withColonRequests(this.stubWrapper);
  }
  public get withAtRequests(): ReturnType<typeof withAtRequests> {
    return withAtRequests(this.stubWrapper);
  }
  public get trailingSlashRequests(): ReturnType<typeof trailingSlashRequests> {
    return trailingSlashRequests(this.stubWrapper);
  }
  public get paramOnlyPathRequests(): ReturnType<typeof paramOnlyPathRequests> {
    return paramOnlyPathRequests(this.stubWrapper);
  }
  public get threeParamsRequests(): ReturnType<typeof threeParamsRequests> {
    return threeParamsRequests(this.stubWrapper);
  }
  public get caseVarietyRequests(): ReturnType<typeof caseVarietyRequests> {
    return caseVarietyRequests(this.stubWrapper);
  }
  public get veryDeepPathRequests(): ReturnType<typeof veryDeepPathRequests> {
    return veryDeepPathRequests(this.stubWrapper);
  }

  public stubOverlapTemplated(response: Parameters<typeof stubOverlapTemplated>[1]): this {
    stubOverlapTemplated(this.stubWrapper, response);
    return this;
  }

  public stubOverlapLiteral(response: Parameters<typeof stubOverlapLiteral>[1]): this {
    stubOverlapLiteral(this.stubWrapper, response);
    return this;
  }

  public stubWithDot(response: Parameters<typeof stubWithDot>[1]): this {
    stubWithDot(this.stubWrapper, response);
    return this;
  }

  public stubWithDash(response: Parameters<typeof stubWithDash>[1]): this {
    stubWithDash(this.stubWrapper, response);
    return this;
  }

  public stubWithUnderscore(response: Parameters<typeof stubWithUnderscore>[1]): this {
    stubWithUnderscore(this.stubWrapper, response);
    return this;
  }

  public stubWithTilde(response: Parameters<typeof stubWithTilde>[1]): this {
    stubWithTilde(this.stubWrapper, response);
    return this;
  }

  public stubWithColon(response: Parameters<typeof stubWithColon>[1]): this {
    stubWithColon(this.stubWrapper, response);
    return this;
  }

  public stubWithAt(response: Parameters<typeof stubWithAt>[1]): this {
    stubWithAt(this.stubWrapper, response);
    return this;
  }

  public stubTrailingSlash(response: Parameters<typeof stubTrailingSlash>[1]): this {
    stubTrailingSlash(this.stubWrapper, response);
    return this;
  }

  public stubParamOnlyPath(response: Parameters<typeof stubParamOnlyPath>[1]): this {
    stubParamOnlyPath(this.stubWrapper, response);
    return this;
  }

  public stubThreeParams(response: Parameters<typeof stubThreeParams>[1]): this {
    stubThreeParams(this.stubWrapper, response);
    return this;
  }

  public stubCaseVariety(response: Parameters<typeof stubCaseVariety>[1]): this {
    stubCaseVariety(this.stubWrapper, response);
    return this;
  }

  public stubVeryDeepPath(response: Parameters<typeof stubVeryDeepPath>[1]): this {
    stubVeryDeepPath(this.stubWrapper, response);
    return this;
  }

  public override reset(): void {
    clearOverlapTemplatedRequests(this.stubWrapper);
    clearOverlapLiteralRequests(this.stubWrapper);
    clearWithDotRequests(this.stubWrapper);
    clearWithDashRequests(this.stubWrapper);
    clearWithUnderscoreRequests(this.stubWrapper);
    clearWithTildeRequests(this.stubWrapper);
    clearWithColonRequests(this.stubWrapper);
    clearWithAtRequests(this.stubWrapper);
    clearTrailingSlashRequests(this.stubWrapper);
    clearParamOnlyPathRequests(this.stubWrapper);
    clearThreeParamsRequests(this.stubWrapper);
    clearCaseVarietyRequests(this.stubWrapper);
    clearVeryDeepPathRequests(this.stubWrapper);
    super.reset();
  }
}
