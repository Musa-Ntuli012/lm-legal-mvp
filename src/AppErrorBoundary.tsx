import {Component} from 'react';
import type {ErrorInfo,ReactNode} from 'react';

type Props={children:ReactNode};
type State={failed:boolean};

export default class AppErrorBoundary extends Component<Props,State>{
 state:State={failed:false};
 static getDerivedStateFromError():State{return {failed:true}}
 componentDidCatch(error:Error,info:ErrorInfo){
  // Keep technical details out of the UI. These stay in the browser console for local diagnosis.
  console.error('LM Legal interface rendering failed',error,info.componentStack);
 }
 private retry=()=>this.setState({failed:false});
 render(){
  if(this.state.failed)return <main className="app-state error-boundary-state" role="alert" aria-labelledby="render-error-title">
   <span className="error-boundary-icon" aria-hidden="true">!</span>
   <h1 id="render-error-title">Something went wrong</h1>
   <p>This page could not be displayed. Your latest changes may not have been saved. Try again, or return home.</p>
   <div className="modal-actions">
    <button className="button primary" onClick={this.retry}>Try again</button>
    <a className="button secondary" href="/">Go to home page</a>
   </div>
   <p className="error-boundary-contact">Still having trouble? <a href="/contact">Contact us</a>.</p>
  </main>;
  return this.props.children;
 }
}
