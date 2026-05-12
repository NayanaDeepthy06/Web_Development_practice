class hello{
     public void coding(int output,int code,int consistency){
        while (output>=1){
            code++;
            consistency++;
        }
    }
    public static void main(String[] args) {
        int correct = 36500000;
        int output =1;
        int consistency=1;
        hello obj = new hello();
        obj.coding(output,correct,consistency);

    }
}

